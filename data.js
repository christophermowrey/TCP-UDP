/**
 * data.js
 * Defines all scenarios, micro-steps, and packet data for the network traffic simulator.
 * Each scenario is a structured object with metadata and an array of micro-steps.
 */

const SCENARIOS = {
  webBrowsing: {
    id: 'webBrowsing',
    title: 'Basic Web Browsing (TCP + HTTP)',
    description: 'See how your browser fetches a web page using TCP\'s reliable connection and HTTP protocol. This shows the complete lifecycle: establishing a connection, requesting a page, receiving the response, and closing the connection.',
    steps: [
      {
        commentary: 'The TCP Three-Way Handshake begins! Before any data can be sent, the client and server must establish a reliable connection. The client sends a SYN (synchronize) packet to initiate the connection.',
        packets: [
          {
            id: 'tcp-syn',
            direction: 'client-to-server',
            timestamp: '0.000000',
            protocol: 'TCP',
            protocolLabel: 'TCP',
            srcIp: '192.168.1.100',
            srcPort: '54321',
            dstIp: '93.184.216.34',
            dstPort: '80',
            flags: ['SYN'],
            seq: 1000,
            ack: 0,
            windowSize: 65535,
            payloadSize: 0,
            summary: 'Connection request (SYN)',
            details: {
              'Source IP': '192.168.1.100',
              'Source Port': '54321 (ephemeral)',
              'Destination IP': '93.184.216.34',
              'Destination Port': '80 (HTTP)',
              'Flags': 'SYN',
              'Sequence Number': '1000',
              'Acknowledgment': '0',
              'Window Size': '65535 bytes',
              'Payload Length': '0 bytes'
            }
          }
        ]
      },
      {
        commentary: 'The server responds with SYN-ACK! The server acknowledges the client\'s request and sends its own synchronization. Notice the server increments the client\'s sequence number by 1 to acknowledge receipt.',
        packets: [
          {
            id: 'tcp-synack',
            direction: 'server-to-client',
            timestamp: '0.023000',
            protocol: 'TCP',
            protocolLabel: 'TCP',
            srcIp: '93.184.216.34',
            srcPort: '80',
            dstIp: '192.168.1.100',
            dstPort: '54321',
            flags: ['SYN', 'ACK'],
            seq: 5000,
            ack: 1001,
            windowSize: 65535,
            payloadSize: 0,
            summary: 'Connection acknowledgment (SYN-ACK)',
            details: {
              'Source IP': '93.184.216.34',
              'Source Port': '80 (HTTP)',
              'Destination IP': '192.168.1.100',
              'Destination Port': '54321 (ephemeral)',
              'Flags': 'SYN, ACK',
              'Sequence Number': '5000',
              'Acknowledgment': '1001',
              'Window Size': '65535 bytes',
              'Payload Length': '0 bytes'
            }
          }
        ]
      },
      {
        commentary: 'The client completes the handshake with an ACK! The connection is now established and both sides are synchronized. Data can now flow reliably in both directions.',
        packets: [
          {
            id: 'tcp-ack',
            direction: 'client-to-server',
            timestamp: '0.023500',
            protocol: 'TCP',
            protocolLabel: 'TCP',
            srcIp: '192.168.1.100',
            srcPort: '54321',
            dstIp: '93.184.216.34',
            dstPort: '80',
            flags: ['ACK'],
            seq: 1001,
            ack: 5001,
            windowSize: 65535,
            payloadSize: 0,
            summary: 'Handshake complete (ACK)',
            details: {
              'Source IP': '192.168.1.100',
              'Source Port': '54321 (ephemeral)',
              'Destination IP': '93.184.216.34',
              'Destination Port': '80 (HTTP)',
              'Flags': 'ACK',
              'Sequence Number': '1001',
              'Acknowledgment': '5001',
              'Window Size': '65535 bytes',
              'Payload Length': '0 bytes'
            }
          }
        ]
      },
      {
        commentary: 'The HTTP request is sent! Now that the TCP connection is established, the browser sends an HTTP GET request for the homepage. The PSH flag tells TCP to immediately push this data to the application.',
        packets: [
          {
            id: 'http-request',
            direction: 'client-to-server',
            timestamp: '0.024000',
            protocol: 'TCP',
            protocolLabel: 'HTTP',
            srcIp: '192.168.1.100',
            srcPort: '54321',
            dstIp: '93.184.216.34',
            dstPort: '80',
            flags: ['PSH', 'ACK'],
            seq: 1001,
            ack: 5001,
            windowSize: 65535,
            payloadSize: 78,
            summary: 'GET / HTTP/1.1',
            payload: 'GET / HTTP/1.1\r\nHost: example.com\r\nUser-Agent: Browser/1.0\r\nAccept: */*\r\n\r\n',
            details: {
              'Source IP': '192.168.1.100',
              'Source Port': '54321 (ephemeral)',
              'Destination IP': '93.184.216.34',
              'Destination Port': '80 (HTTP)',
              'Flags': 'PSH, ACK',
              'Sequence Number': '1001',
              'Acknowledgment': '5001',
              'Window Size': '65535 bytes',
              'Payload Length': '78 bytes',
              'HTTP Method': 'GET',
              'HTTP Path': '/',
              'HTTP Version': 'HTTP/1.1',
              'Host': 'example.com'
            }
          }
        ]
      },
      {
        commentary: 'The server sends the HTTP response! The server returns a 200 OK status with the HTML content. The sequence number advances by 78 (the size of the request) to acknowledge the client\'s data was received.',
        packets: [
          {
            id: 'http-response',
            direction: 'server-to-client',
            timestamp: '0.145000',
            protocol: 'TCP',
            protocolLabel: 'HTTP',
            srcIp: '93.184.216.34',
            srcPort: '80',
            dstIp: '192.168.1.100',
            dstPort: '54321',
            flags: ['PSH', 'ACK'],
            seq: 5001,
            ack: 1079,
            windowSize: 65535,
            payloadSize: 512,
            summary: '200 OK',
            payload: 'HTTP/1.1 200 OK\r\nContent-Type: text/html\r\nContent-Length: 438\r\n\r\n<!DOCTYPE html><html><head><title>Example</title></head><body><h1>Example Domain</h1><p>This domain is for use in illustrative examples...</p></body></html>',
            details: {
              'Source IP': '93.184.216.34',
              'Source Port': '80 (HTTP)',
              'Destination IP': '192.168.1.100',
              'Destination Port': '54321 (ephemeral)',
              'Flags': 'PSH, ACK',
              'Sequence Number': '5001',
              'Acknowledgment': '1079',
              'Window Size': '65535 bytes',
              'Payload Length': '512 bytes',
              'HTTP Status': '200 OK',
              'Content-Type': 'text/html',
              'Content-Length': '438 bytes'
            }
          }
        ]
      },
      {
        commentary: 'The client acknowledges the response! This ACK confirms the client successfully received the web page data. Now the browser can render the page!',
        packets: [
          {
            id: 'http-ack',
            direction: 'client-to-server',
            timestamp: '0.145500',
            protocol: 'TCP',
            protocolLabel: 'TCP',
            srcIp: '192.168.1.100',
            srcPort: '54321',
            dstIp: '93.184.216.34',
            dstPort: '80',
            flags: ['ACK'],
            seq: 1079,
            ack: 5513,
            windowSize: 65535,
            payloadSize: 0,
            summary: 'Data acknowledged',
            details: {
              'Source IP': '192.168.1.100',
              'Source Port': '54321 (ephemeral)',
              'Destination IP': '93.184.216.34',
              'Destination Port': '80 (HTTP)',
              'Flags': 'ACK',
              'Sequence Number': '1079',
              'Acknowledgment': '5513',
              'Window Size': '65535 bytes',
              'Payload Length': '0 bytes'
            }
          }
        ]
      },
      {
        commentary: 'The client initiates connection closing! When done, the client sends a FIN (finish) packet to gracefully close the connection. The connection termination also requires a handshake.',
        packets: [
          {
            id: 'tcp-fin1',
            direction: 'client-to-server',
            timestamp: '0.200000',
            protocol: 'TCP',
            protocolLabel: 'TCP',
            srcIp: '192.168.1.100',
            srcPort: '54321',
            dstIp: '93.184.216.34',
            dstPort: '80',
            flags: ['FIN', 'ACK'],
            seq: 1079,
            ack: 5513,
            windowSize: 65535,
            payloadSize: 0,
            summary: 'Connection close request (FIN)',
            details: {
              'Source IP': '192.168.1.100',
              'Source Port': '54321 (ephemeral)',
              'Destination IP': '93.184.216.34',
              'Destination Port': '80 (HTTP)',
              'Flags': 'FIN, ACK',
              'Sequence Number': '1079',
              'Acknowledgment': '5513',
              'Window Size': '65535 bytes',
              'Payload Length': '0 bytes'
            }
          }
        ]
      },
      {
        commentary: 'The server acknowledges the FIN! The server confirms it received the client\'s close request. The server is now half-closed and will send its own FIN.',
        packets: [
          {
            id: 'tcp-fin-ack1',
            direction: 'server-to-client',
            timestamp: '0.223000',
            protocol: 'TCP',
            protocolLabel: 'TCP',
            srcIp: '93.184.216.34',
            srcPort: '80',
            dstIp: '192.168.1.100',
            dstPort: '54321',
            flags: ['ACK'],
            seq: 5513,
            ack: 1080,
            windowSize: 65535,
            payloadSize: 0,
            summary: 'Close acknowledged',
            details: {
              'Source IP': '93.184.216.34',
              'Source Port': '80 (HTTP)',
              'Destination IP': '192.168.1.100',
              'Destination Port': '54321 (ephemeral)',
              'Flags': 'ACK',
              'Sequence Number': '5513',
              'Acknowledgment': '1080',
              'Window Size': '65535 bytes',
              'Payload Length': '0 bytes'
            }
          }
        ]
      },
      {
        commentary: 'The server sends its own FIN! The server is ready to close its side of the connection as well.',
        packets: [
          {
            id: 'tcp-fin2',
            direction: 'server-to-client',
            timestamp: '0.223500',
            protocol: 'TCP',
            protocolLabel: 'TCP',
            srcIp: '93.184.216.34',
            srcPort: '80',
            dstIp: '192.168.1.100',
            dstPort: '54321',
            flags: ['FIN', 'ACK'],
            seq: 5513,
            ack: 1080,
            windowSize: 65535,
            payloadSize: 0,
            summary: 'Server close request (FIN)',
            details: {
              'Source IP': '93.184.216.34',
              'Source Port': '80 (HTTP)',
              'Destination IP': '192.168.1.100',
              'Destination Port': '54321 (ephemeral)',
              'Flags': 'FIN, ACK',
              'Sequence Number': '5513',
              'Acknowledgment': '1080',
              'Window Size': '65535 bytes',
              'Payload Length': '0 bytes'
            }
          }
        ]
      },
      {
        commentary: 'Connection fully closed! The client sends the final ACK, and the TCP connection is completely terminated. Both sides can now free up the resources used by this connection.',
        packets: [
          {
            id: 'tcp-fin-ack2',
            direction: 'client-to-server',
            timestamp: '0.224000',
            protocol: 'TCP',
            protocolLabel: 'TCP',
            srcIp: '192.168.1.100',
            srcPort: '54321',
            dstIp: '93.184.216.34',
            dstPort: '80',
            flags: ['ACK'],
            seq: 1080,
            ack: 5514,
            windowSize: 65535,
            payloadSize: 0,
            summary: 'Connection closed',
            details: {
              'Source IP': '192.168.1.100',
              'Source Port': '54321 (ephemeral)',
              'Destination IP': '93.184.216.34',
              'Destination Port': '80 (HTTP)',
              'Flags': 'ACK',
              'Sequence Number': '1080',
              'Acknowledgment': '5514',
              'Window Size': '65535 bytes',
              'Payload Length': '0 bytes'
            }
          }
        ]
      }
    ]
  },

  dnsLookup: {
    id: 'dnsLookup',
    title: 'DNS Lookup (UDP)',
    description: 'Before visiting a website by name (like "example.com"), your computer needs to find its IP address. DNS (Domain Name System) translates human-readable names into IP addresses. Unlike TCP, UDP is connectionless—no handshake needed!',
    steps: [
      {
        commentary: 'The client sends a DNS query! The computer asks a DNS server (Google\'s public DNS at 8.8.8.8) to translate "example.com" into an IP address. UDP is used because it\'s faster than TCP—no connection setup required. Notice we go straight to port 53, the standard DNS port.',
        packets: [
          {
            id: 'dns-query',
            direction: 'client-to-server',
            timestamp: '0.000000',
            protocol: 'UDP',
            protocolLabel: 'DNS',
            srcIp: '192.168.1.100',
            srcPort: '51234',
            dstIp: '8.8.8.8',
            dstPort: '53',
            payloadSize: 45,
            summary: 'Query: What is the IP of example.com?',
            payload: 'DNS Query:\nTransaction ID: 0x1a2b\nQuestions: 1\nName: example.com\nType: A (IPv4 address)\nClass: IN (Internet)',
            details: {
              'Source IP': '192.168.1.100',
              'Source Port': '51234 (ephemeral)',
              'Destination IP': '8.8.8.8 (Google DNS)',
              'Destination Port': '53 (DNS)',
              'Protocol': 'UDP',
              'Payload Length': '45 bytes',
              'Transaction ID': '0x1a2b',
              'Flags': 'Standard query',
              'Questions': '1',
              'Query Name': 'example.com',
              'Query Type': 'A (IPv4 address)',
              'Query Class': 'IN (Internet)'
            }
          }
        ]
      },
      {
        commentary: 'The DNS server responds with the answer! The DNS server looks up "example.com" in its records and sends back the IP address: 93.184.216.34. Now your computer knows where to send HTTP requests! UDP doesn\'t confirm delivery, but if no response comes, your computer can simply retry.',
        packets: [
          {
            id: 'dns-response',
            direction: 'server-to-client',
            timestamp: '0.028000',
            protocol: 'UDP',
            protocolLabel: 'DNS',
            srcIp: '8.8.8.8',
            srcPort: '53',
            dstIp: '192.168.1.100',
            dstPort: '51234',
            payloadSize: 61,
            summary: 'Response: example.com is at 93.184.216.34',
            payload: 'DNS Response:\nTransaction ID: 0x1a2b\nFlags: Response, No error\nQuestions: 1\nAnswers: 1\nName: example.com\nType: A\nClass: IN\nTTL: 86400 seconds (1 day)\nIP Address: 93.184.216.34',
            details: {
              'Source IP': '8.8.8.8 (Google DNS)',
              'Source Port': '53 (DNS)',
              'Destination IP': '192.168.1.100',
              'Destination Port': '51234 (ephemeral)',
              'Protocol': 'UDP',
              'Payload Length': '61 bytes',
              'Transaction ID': '0x1a2b',
              'Flags': 'Response, No error',
              'Questions': '1',
              'Answers': '1',
              'Answer Name': 'example.com',
              'Answer Type': 'A (IPv4 address)',
              'Answer Class': 'IN (Internet)',
              'TTL': '86400 seconds (1 day)',
              'IP Address': '93.184.216.34'
            }
          }
        ]
      }
    ]
  }
};
