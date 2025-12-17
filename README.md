# Network Traffic Visualizer

An interactive educational tool for CS 101 students that visualizes network traffic between computers. See real TCP, UDP, HTTP, and DNS packets in action!

![Network Traffic Visualizer](https://img.shields.io/badge/status-active-success.svg)
![No Dependencies](https://img.shields.io/badge/dependencies-none-blue.svg)
![GitHub Pages Ready](https://img.shields.io/badge/GitHub%20Pages-ready-brightgreen.svg)

## 🎯 Features

- **Two Educational Scenarios:**
  - Basic Web Browsing (TCP + HTTP) - Complete connection lifecycle
  - DNS Lookup (UDP) - Domain name resolution
  
- **Realistic Packet Data:**
  - Actual protocol fields (IP addresses, ports, sequence numbers, flags)
  - TCP three-way handshake and connection teardown
  - HTTP request/response with headers
  - UDP connectionless communication
  
- **Interactive Controls:**
  - Step-by-step navigation (Next/Back)
  - Auto-play mode with pause
  - Expandable packet details
  - Reset functionality
  
- **Educational Commentary:**
  - Beginner-friendly explanations for each step
  - Field reference legend
  - Real-world context
  
- **Mobile-First Design:**
  - Fully responsive layout
  - Works on phones, tablets, and desktops
  - No external dependencies

## 🚀 Quick Start

### Running Locally

This is a static site with no build step required. Choose any method:

#### Option 1: Open Directly (Simplest)
```bash
# Just open the file in your browser
open index.html
# or on Windows: start index.html
# or on Linux: xdg-open index.html
```

#### Option 2: Python HTTP Server (Recommended)
```bash
# Python 3
python3 -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Then visit: http://localhost:8000
```

#### Option 3: Node.js HTTP Server
```bash
# Install http-server globally (once)
npm install -g http-server

# Run server
http-server -p 8000

# Then visit: http://localhost:8000
```

#### Option 4: VS Code Live Server
1. Install "Live Server" extension in VS Code
2. Right-click `index.html`
3. Select "Open with Live Server"

## 📦 Deploying to GitHub Pages

### Method 1: Using GitHub UI (Easiest)

1. **Push your code to GitHub:**
   ```bash
   git add .
   git commit -m "Initial commit: Network Traffic Visualizer"
   git push origin main
   ```

2. **Enable GitHub Pages:**
   - Go to your repository on GitHub
   - Click **Settings** → **Pages** (in left sidebar)
   - Under "Source", select branch: `main`
   - Select folder: `/ (root)`
   - Click **Save**

3. **Access your site:**
   - Your site will be live at: `https://[username].github.io/[repository-name]/`
   - Wait 1-2 minutes for initial deployment

### Method 2: Using GitHub CLI

```bash
# Enable Pages programmatically
gh repo edit --enable-pages --pages-branch main

# Check deployment status
gh pages build
```

### Custom Domain (Optional)

1. Create a `CNAME` file in the repository root:
   ```
   yourdomain.com
   ```

2. Configure DNS records with your domain provider:
   - Add a CNAME record pointing to `[username].github.io`

3. In GitHub Settings → Pages, enter your custom domain

## 📂 Project Structure

```
TCP-UDP/
├── index.html          # Main HTML structure
├── styles.css          # Mobile-first responsive styling
├── app.js              # Application logic and event handlers
├── data.js             # Scenario definitions and packet data
└── README.md           # This file
```

## 🛠️ Architecture

### Data-Driven Design

The application uses a structured data model defined in `data.js`:

```javascript
SCENARIOS = {
  scenarioId: {
    title: "Scenario Name",
    description: "What this demonstrates",
    steps: [
      {
        commentary: "Beginner-friendly explanation",
        packets: [
          {
            id: "unique-id",
            direction: "client-to-server" | "server-to-client",
            timestamp: "0.000000",
            protocol: "TCP" | "UDP",
            protocolLabel: "TCP" | "UDP" | "HTTP" | "DNS",
            srcIp: "192.168.1.100",
            srcPort: "54321",
            dstIp: "93.184.216.34",
            dstPort: "80",
            flags: ["SYN", "ACK"],  // TCP only
            seq: 1000,               // TCP only
            ack: 0,                  // TCP only
            summary: "Brief description",
            payload: "Actual payload content",
            details: {
              "Field Name": "Field Value",
              // ... more fields
            }
          }
        ]
      }
    ]
  }
}
```

### Component Breakdown

**State Management (`app.js`):**
- Current scenario and step tracking
- Displayed packets array
- Auto-play timer management
- Expanded packet tracking

**Rendering (`app.js`):**
- Dynamic packet bubble creation
- Expandable detail sections
- Smooth animations and transitions
- Auto-scrolling message thread

**Styling (`styles.css`):**
- CSS custom properties for theming
- Mobile-first responsive breakpoints
- Protocol-specific color coding
- Smooth transitions and animations

## ➕ Adding a New Scenario

### Step 1: Define Your Scenario Data

Edit `data.js` and add a new scenario object:

```javascript
const SCENARIOS = {
  // ... existing scenarios ...
  
  myNewScenario: {
    id: 'myNewScenario',
    title: 'My New Network Scenario',
    description: 'Explain what this scenario demonstrates to beginners.',
    steps: [
      {
        commentary: 'Explain what happens in this step',
        packets: [
          {
            id: 'packet-1',
            direction: 'client-to-server',
            timestamp: '0.000000',
            protocol: 'TCP',
            protocolLabel: 'TCP',
            srcIp: '192.168.1.100',
            srcPort: '54321',
            dstIp: '93.184.216.34',
            dstPort: '443',
            flags: ['SYN'],
            seq: 1000,
            ack: 0,
            windowSize: 65535,
            payloadSize: 0,
            summary: 'Connection request',
            details: {
              'Source IP': '192.168.1.100',
              'Destination IP': '93.184.216.34',
              // Add more fields...
            }
          }
        ]
      },
      // Add more steps...
    ]
  }
};
```

### Step 2: Add to Scenario Selector

Edit `index.html` and add an option to the dropdown:

```html
<select id="scenario-select" class="scenario-select">
  <option value="webBrowsing">Basic Web Browsing (TCP + HTTP)</option>
  <option value="dnsLookup">DNS Lookup (UDP)</option>
  <option value="myNewScenario">My New Network Scenario</option>
</select>
```

### Step 3: (Optional) Update Server IP Logic

If your scenario uses a different server IP, update `app.js` in the `loadScenario()` function:

```javascript
// Update server IP label based on scenario
if (scenarioId === 'dnsLookup') {
  elements.serverIpLabel.textContent = '8.8.8.8 (DNS)';
} else if (scenarioId === 'myNewScenario') {
  elements.serverIpLabel.textContent = 'Your Server IP';
} else {
  elements.serverIpLabel.textContent = '93.184.216.34';
}
```

### Step 4: Test Your Scenario

1. Open the site locally
2. Select your new scenario from the dropdown
3. Use Next/Auto-Play to verify all steps work correctly
4. Check that packet details display properly
5. Test on mobile and desktop

### Tips for Creating Scenarios

**Keep it Educational:**
- Write commentary for absolute beginners
- Explain why each packet is sent
- Connect to real-world applications

**Realistic Packet Data:**
- Use actual IP addresses (private for client, public for servers)
- Increment sequence numbers correctly (TCP)
- Use standard port numbers (80=HTTP, 443=HTTPS, 53=DNS, etc.)
- Include realistic timestamps (microsecond precision)

**Micro-Step Grouping:**
- Group related packets (e.g., handshake) into one step
- Each step should represent a logical operation
- Keep commentary focused on one concept per step

**Protocol Accuracy:**
- TCP requires SYN, SYN-ACK, ACK to establish
- TCP requires FIN, ACK, FIN, ACK to close
- UDP has no connection setup
- Sequence/ack numbers must increment correctly

## 🎨 Customization

### Changing Colors

Edit CSS custom properties in `styles.css`:

```css
:root {
  --color-primary: #2563eb;      /* Main blue */
  --color-client: #3b82f6;       /* Client packets */
  --color-server: #10b981;       /* Server packets */
  --color-tcp: #8b5cf6;          /* TCP badge */
  --color-udp: #f59e0b;          /* UDP badge */
  --color-http: #06b6d4;         /* HTTP badge */
  --color-dns: #f97316;          /* DNS badge */
}
```

### Adjusting Auto-Play Speed

Edit the delay in `app.js`:

```javascript
function autoPlayStep() {
  // ...
  const delay = 900; // Change this value (milliseconds)
  state.autoPlayTimer = setTimeout(autoPlayStep, delay);
}
```

### Modifying Packet Stagger Animation

Edit the stagger delay in `app.js`:

```javascript
function handleNext() {
  // ...
  step.packets.forEach((packet, index) => {
    setTimeout(() => {
      addPacketToThread(packet);
    }, index * 200); // Change this value (milliseconds)
  });
}
```

## 🧪 Testing Checklist

Before deploying, test:

- ✅ All scenarios load correctly
- ✅ Next/Back buttons work
- ✅ Auto-play starts, pauses, and stops
- ✅ Reset clears the thread
- ✅ Packets expand/collapse on click
- ✅ Scenario switching works
- ✅ Mobile responsive layout
- ✅ Tablet responsive layout
- ✅ Desktop side-by-side layout
- ✅ Legend expands/collapses
- ✅ Smooth animations
- ✅ No console errors

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. **Adding Scenarios:** Follow the structure in `data.js`
2. **Bug Fixes:** Test thoroughly before submitting
3. **Enhancements:** Keep the educational focus
4. **Code Style:** Match existing formatting
5. **Documentation:** Update README if needed

## 📝 License

This project is open source and available for educational use.

## 🙏 Acknowledgments

- Built for CS 101 students learning about networking
- Inspired by real packet capture tools like Wireshark
- Designed to be accessible to total beginners

## 📧 Support

If you encounter issues or have questions:
1. Check this README for documentation
2. Review the code comments in each file
3. Open an issue on GitHub
4. Test in a different browser

## 🔮 Future Enhancements

Potential additions for future versions:

- **More Scenarios:**
  - HTTPS/TLS handshake
  - Email (SMTP)
  - FTP file transfer
  - WebSocket connection
  
- **Advanced Features:**
  - Packet loss simulation
  - Network latency visualization
  - Retransmission scenarios
  - Multiple concurrent connections
  
- **Educational Tools:**
  - Quiz mode
  - Packet capture import
  - Custom scenario builder
  - Printable worksheets

## 📚 Educational Resources

To learn more about networking:

- **TCP/IP:** RFC 793 (TCP), RFC 791 (IP)
- **HTTP:** RFC 2616 (HTTP/1.1)
- **DNS:** RFC 1035
- **Books:** "Computer Networks" by Tanenbaum
- **Tools:** Wireshark for real packet analysis

---

**Made with ❤️ for CS 101 students**
