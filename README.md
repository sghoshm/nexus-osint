# Nexus OSINT Engine

Nexus is a blazing-fast, client-side Open Source Intelligence (OSINT) aggregation engine built with React and Vite. It is designed to instantly classify arbitrary target data (IPs, Domains, Emails, Crypto Wallets, Usernames, Phone Numbers) and query them against multiple public-tier intelligence APIs—without requiring a backend server or complex API key configurations.

## Core Architecture

The entire application relies on a "Zero-Trust Client Engine". By leveraging `Zustand` for state management and `Framer Motion` for high-performance aesthetic UI rendering, Nexus processes input natively:

### 1. The Input Classifier (`utils/inputClassifier.js`)
When a target string is entered, a highly optimized regex pattern-matching engine intercepts the payload to determine the exact intelligence vector (e.g., detecting if a string is a Bitcoin address vs Ethereum, extracting email domains, or routing standard keywords).

### 2. The Intelligence Modules (`services/`)
Once classified, the intelligence is routed to one of the concurrent fetching services, mapping against public APIs:
- **IP Analyzer**: Determines local (RFC 1918) networks or fetches global geographic & ISP telemetry via public IP-whois endpoints.
- **Domain Interrogator**: Pulls WHOIS registration artifacts, parsing creation lifecycles, and directly pings Google DNS Over HTTPS for live `A`, `MX`, and `TXT` (SPF/DMARC) records.
- **Email Validator**: Connects to the Debounce Disposable API to identify burner networks and verifies mail exchanger deliverability. 
- **Crypto Ledger**: Traces Bitcoin network chains using the open Blockchain API, extracting live historical transaction blocks and exact unspent balances natively.
- **Username Fingerprinter**: Hits the open GitHub API to pull developer footprint telemetry.
- **Target Context (Keywords)**: Extracts global encyclopedic contexts via Wikipedia extracts and simultaneously queries HackerNews via Algolia for deep technical/security chatter.
- **Telecom Formatter**: Utilizes `libphonenumber-js/max` to decode raw digits into globally validated origins, line types (mobile vs landline), and international formats instantly.

## Tech Stack
- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Data Fetching**: TanStack React Query (cached memory hooks)
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Local Development Initialization

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Boot the local Vite development server:
   ```bash
   npm run dev
   ```
4. Access the engine array locally at `http://localhost:5173`.

## Deployment
Because Nexus is 100% client side, it doesn't require cloud scaling or Docker setups. You can export a production bundle instantly using `npm run build` and drop the static `dist/` envelope into Netlify, Vercel, or AWS S3 for zero-maintenance CI/CD.
