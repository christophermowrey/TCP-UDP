/**
 * app.js
 * Main application logic for network traffic visualizer
 */

// ============================================================================
// STATE MANAGEMENT
// ============================================================================

const state = {
  currentScenario: null,
  currentStepIndex: -1,
  displayedPackets: [],
  isAutoPlaying: false,
  autoPlayTimer: null,
  expandedPackets: new Set()
};

// ============================================================================
// DOM ELEMENTS
// ============================================================================

const elements = {
  scenarioSelect: document.getElementById('scenario-select'),
  scenarioDescription: document.getElementById('scenario-description'),
  messageThread: document.getElementById('message-thread'),
  commentaryContent: document.getElementById('commentary-content'),
  currentStep: document.getElementById('current-step'),
  totalSteps: document.getElementById('total-steps'),
  btnBack: document.getElementById('btn-back'),
  btnNext: document.getElementById('btn-next'),
  btnReset: document.getElementById('btn-reset'),
  btnAutoPlay: document.getElementById('btn-autoplay'),
  legendToggle: document.getElementById('legend-toggle'),
  legendContent: document.getElementById('legend-content'),
  legendToggleIcon: document.getElementById('legend-toggle-icon'),
  serverIpLabel: document.getElementById('server-ip-label')
};

// ============================================================================
// INITIALIZATION
// ============================================================================

/**
 * Initialize the application on page load
 */
function init() {
  // Load first scenario by default
  loadScenario('webBrowsing');
  
  // Attach event listeners
  elements.scenarioSelect.addEventListener('change', handleScenarioChange);
  elements.btnNext.addEventListener('click', handleNext);
  elements.btnBack.addEventListener('click', handleBack);
  elements.btnReset.addEventListener('click', handleReset);
  elements.btnAutoPlay.addEventListener('click', handleAutoPlay);
  elements.legendToggle.addEventListener('click', toggleLegend);
  
  // Update UI
  updateControls();
}

// ============================================================================
// SCENARIO MANAGEMENT
// ============================================================================

/**
 * Load a scenario by ID
 * @param {string} scenarioId - The ID of the scenario to load
 */
function loadScenario(scenarioId) {
  const scenario = SCENARIOS[scenarioId];
  if (!scenario) {
    console.error(`Scenario not found: ${scenarioId}`);
    return;
  }
  
  // Stop auto-play if running
  if (state.isAutoPlaying) {
    stopAutoPlay();
  }
  
  // Update state
  state.currentScenario = scenario;
  state.currentStepIndex = -1;
  state.displayedPackets = [];
  state.expandedPackets.clear();
  
  // Update UI
  elements.scenarioDescription.textContent = scenario.description;
  elements.messageThread.innerHTML = '';
  elements.totalSteps.textContent = scenario.steps.length;
  elements.currentStep.textContent = '0';
  
  // Update server IP label based on scenario
  if (scenarioId === 'dnsLookup') {
    elements.serverIpLabel.textContent = '8.8.8.8 (DNS)';
  } else {
    elements.serverIpLabel.textContent = '93.184.216.34';
  }
  
  // Show initial commentary
  elements.commentaryContent.innerHTML = '<p>Select a scenario and press <strong>Next</strong> or <strong>Auto-Play</strong> to begin the simulation.</p>';
  
  updateControls();
}

/**
 * Handle scenario selection change
 */
function handleScenarioChange() {
  const scenarioId = elements.scenarioSelect.value;
  loadScenario(scenarioId);
}

// ============================================================================
// STEP NAVIGATION
// ============================================================================

/**
 * Advance to the next step
 */
function handleNext() {
  if (!state.currentScenario) return;
  
  const nextIndex = state.currentStepIndex + 1;
  if (nextIndex >= state.currentScenario.steps.length) return;
  
  state.currentStepIndex = nextIndex;
  const step = state.currentScenario.steps[nextIndex];
  
  // Update commentary
  elements.commentaryContent.innerHTML = `<p>${step.commentary}</p>`;
  elements.currentStep.textContent = nextIndex + 1;
  
  // Add packets for this step
  step.packets.forEach((packet, index) => {
    setTimeout(() => {
      addPacketToThread(packet);
    }, index * 200); // Stagger packet appearance
  });
  
  updateControls();
}

/**
 * Go back to the previous step
 */
function handleBack() {
  if (!state.currentScenario || state.currentStepIndex <= 0) return;
  
  // Get the current step to remove its packets
  const currentStep = state.currentScenario.steps[state.currentStepIndex];
  const packetsToRemove = currentStep.packets.length;
  
  // Remove packets
  for (let i = 0; i < packetsToRemove; i++) {
    const packetToRemove = state.displayedPackets.pop();
    if (packetToRemove) {
      const packetElement = document.getElementById(`packet-${packetToRemove.id}`);
      if (packetElement) {
        packetElement.remove();
      }
      state.expandedPackets.delete(packetToRemove.id);
    }
  }
  
  // Update state
  state.currentStepIndex--;
  elements.currentStep.textContent = state.currentStepIndex + 1;
  
  // Update commentary to previous step or initial
  if (state.currentStepIndex >= 0) {
    const prevStep = state.currentScenario.steps[state.currentStepIndex];
    elements.commentaryContent.innerHTML = `<p>${prevStep.commentary}</p>`;
  } else {
    elements.commentaryContent.innerHTML = '<p>Select a scenario and press <strong>Next</strong> or <strong>Auto-Play</strong> to begin the simulation.</p>';
    elements.currentStep.textContent = '0';
  }
  
  updateControls();
}

/**
 * Reset the current scenario
 */
function handleReset() {
  if (!state.currentScenario) return;
  
  // Stop auto-play if running
  if (state.isAutoPlaying) {
    stopAutoPlay();
  }
  
  // Reset state
  state.currentStepIndex = -1;
  state.displayedPackets = [];
  state.expandedPackets.clear();
  
  // Clear UI
  elements.messageThread.innerHTML = '';
  elements.currentStep.textContent = '0';
  elements.commentaryContent.innerHTML = '<p>Select a scenario and press <strong>Next</strong> or <strong>Auto-Play</strong> to begin the simulation.</p>';
  
  updateControls();
}

// ============================================================================
// AUTO-PLAY
// ============================================================================

/**
 * Handle auto-play button click
 */
function handleAutoPlay() {
  if (state.isAutoPlaying) {
    stopAutoPlay();
  } else {
    startAutoPlay();
  }
}

/**
 * Start auto-play mode
 */
function startAutoPlay() {
  if (!state.currentScenario) return;
  
  state.isAutoPlaying = true;
  elements.btnAutoPlay.classList.add('playing');
  elements.btnAutoPlay.innerHTML = '<span class="btn-icon">⏸</span> Pause';
  
  // If at the end, reset first
  if (state.currentStepIndex >= state.currentScenario.steps.length - 1) {
    handleReset();
  }
  
  // Auto-advance
  autoPlayStep();
}

/**
 * Stop auto-play mode
 */
function stopAutoPlay() {
  state.isAutoPlaying = false;
  if (state.autoPlayTimer) {
    clearTimeout(state.autoPlayTimer);
    state.autoPlayTimer = null;
  }
  elements.btnAutoPlay.classList.remove('playing');
  elements.btnAutoPlay.innerHTML = '<span class="btn-icon">▶</span> Auto-Play';
  updateControls();
}

/**
 * Execute one auto-play step
 */
function autoPlayStep() {
  if (!state.isAutoPlaying) return;
  
  // Check if we can advance
  if (state.currentStepIndex >= state.currentScenario.steps.length - 1) {
    stopAutoPlay();
    return;
  }
  
  // Advance to next step
  handleNext();
  
  // Schedule next step
  const delay = 900; // ~900ms between steps
  state.autoPlayTimer = setTimeout(autoPlayStep, delay);
}

// ============================================================================
// PACKET RENDERING
// ============================================================================

/**
 * Add a packet to the message thread
 * @param {Object} packet - The packet data to render
 */
function addPacketToThread(packet) {
  state.displayedPackets.push(packet);
  
  // Create packet element
  const packetDiv = document.createElement('div');
  packetDiv.className = `packet ${packet.direction}`;
  packetDiv.id = `packet-${packet.id}`;
  
  const bubbleDiv = document.createElement('div');
  bubbleDiv.className = 'packet-bubble';
  bubbleDiv.onclick = () => togglePacketDetails(packet.id);
  
  // Packet header
  const headerDiv = document.createElement('div');
  headerDiv.className = 'packet-header';
  
  // Meta information (protocol + timestamp)
  const metaDiv = document.createElement('div');
  metaDiv.className = 'packet-meta';
  
  const protocolBadge = document.createElement('span');
  protocolBadge.className = `protocol-badge ${packet.protocolLabel.toLowerCase()}`;
  protocolBadge.textContent = packet.protocolLabel;
  
  const timestamp = document.createElement('span');
  timestamp.className = 'timestamp';
  timestamp.textContent = `${packet.timestamp}s`;
  
  metaDiv.appendChild(protocolBadge);
  metaDiv.appendChild(timestamp);
  
  // Route information
  const routeDiv = document.createElement('div');
  routeDiv.className = 'packet-route';
  routeDiv.innerHTML = `
    <span>${packet.srcIp}:${packet.srcPort}</span>
    <span class="arrow">→</span>
    <span>${packet.dstIp}:${packet.dstPort}</span>
  `;
  
  // Summary
  const summaryDiv = document.createElement('div');
  summaryDiv.className = 'packet-summary';
  summaryDiv.textContent = packet.summary;
  
  headerDiv.appendChild(metaDiv);
  headerDiv.appendChild(routeDiv);
  
  // Flags for TCP packets
  if (packet.flags && packet.flags.length > 0) {
    const flagsDiv = document.createElement('div');
    flagsDiv.className = 'packet-flags';
    packet.flags.forEach(flag => {
      const flagBadge = document.createElement('span');
      flagBadge.className = 'flag-badge';
      flagBadge.textContent = flag;
      flagsDiv.appendChild(flagBadge);
    });
    headerDiv.appendChild(flagsDiv);
  }
  
  headerDiv.appendChild(summaryDiv);
  
  // Expand hint
  const hintDiv = document.createElement('div');
  hintDiv.className = 'expand-hint';
  hintDiv.textContent = 'Click to expand details';
  
  bubbleDiv.appendChild(headerDiv);
  bubbleDiv.appendChild(hintDiv);
  
  // Details section (hidden by default)
  const detailsDiv = createPacketDetails(packet);
  detailsDiv.style.display = 'none';
  bubbleDiv.appendChild(detailsDiv);
  
  packetDiv.appendChild(bubbleDiv);
  elements.messageThread.appendChild(packetDiv);
  
  // Auto-scroll to bottom
  elements.messageThread.scrollTop = elements.messageThread.scrollHeight;
}

/**
 * Create the details section for a packet
 * @param {Object} packet - The packet data
 * @returns {HTMLElement} The details div
 */
function createPacketDetails(packet) {
  const detailsDiv = document.createElement('div');
  detailsDiv.className = 'packet-details';
  detailsDiv.id = `details-${packet.id}`;
  
  const gridDiv = document.createElement('div');
  gridDiv.className = 'details-grid';
  
  // Render each detail field
  if (packet.details) {
    for (const [label, value] of Object.entries(packet.details)) {
      const rowDiv = document.createElement('div');
      rowDiv.className = 'detail-row';
      
      const labelSpan = document.createElement('span');
      labelSpan.className = 'detail-label';
      labelSpan.textContent = label;
      
      const valueSpan = document.createElement('span');
      valueSpan.className = 'detail-value';
      valueSpan.textContent = value;
      
      rowDiv.appendChild(labelSpan);
      rowDiv.appendChild(valueSpan);
      gridDiv.appendChild(rowDiv);
    }
  }
  
  detailsDiv.appendChild(gridDiv);
  
  // Add payload if present
  if (packet.payload) {
    const payloadDiv = document.createElement('div');
    payloadDiv.className = 'packet-payload';
    payloadDiv.textContent = packet.payload;
    detailsDiv.appendChild(payloadDiv);
  }
  
  return detailsDiv;
}

/**
 * Toggle packet details visibility
 * @param {string} packetId - The ID of the packet
 */
function togglePacketDetails(packetId) {
  const detailsDiv = document.getElementById(`details-${packetId}`);
  const hintDiv = document.querySelector(`#packet-${packetId} .expand-hint`);
  
  if (!detailsDiv) return;
  
  if (state.expandedPackets.has(packetId)) {
    // Collapse
    detailsDiv.style.display = 'none';
    hintDiv.textContent = 'Click to expand details';
    state.expandedPackets.delete(packetId);
  } else {
    // Expand
    detailsDiv.style.display = 'block';
    hintDiv.textContent = 'Click to collapse details';
    state.expandedPackets.add(packetId);
  }
}

// ============================================================================
// UI CONTROLS
// ============================================================================

/**
 * Update control button states
 */
function updateControls() {
  if (!state.currentScenario) {
    elements.btnNext.disabled = true;
    elements.btnBack.disabled = true;
    elements.btnReset.disabled = true;
    elements.btnAutoPlay.disabled = true;
    return;
  }
  
  const atStart = state.currentStepIndex < 0;
  const atEnd = state.currentStepIndex >= state.currentScenario.steps.length - 1;
  
  elements.btnBack.disabled = atStart || state.isAutoPlaying;
  elements.btnNext.disabled = atEnd || state.isAutoPlaying;
  elements.btnReset.disabled = atStart && state.displayedPackets.length === 0;
  elements.btnAutoPlay.disabled = false;
}

/**
 * Toggle legend visibility
 */
function toggleLegend() {
  const isHidden = elements.legendContent.style.display === 'none';
  
  if (isHidden) {
    elements.legendContent.style.display = 'block';
    elements.legendToggleIcon.classList.add('open');
    elements.legendToggleIcon.textContent = '▲';
  } else {
    elements.legendContent.style.display = 'none';
    elements.legendToggleIcon.classList.remove('open');
    elements.legendToggleIcon.textContent = '▼';
  }
}

// ============================================================================
// START APPLICATION
// ============================================================================

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
