<div align="center">
  <img src="public/favicon.svg" width="120" alt="Nexus OSINT Logo" />
  <h1>NEXUS OSINT ENGINE</h1>
  <p><b>Advanced Client-Side Open Source Intelligence Aggregation Platform</b></p>
</div>

<br/>

Nexus is a blazing-fast, strictly client-side Open Source Intelligence (OSINT) engine built with React 19 and Vite. Designed for security researchers, cyber investigators, and enthusiasts, Nexus instantly classifies arbitrary target data strings—such as IPv4 addresses, Domain Names, Email Addresses, Crypto Wallets, Usernames, and Phone Numbers—and cross-references them against multiple public-tier intelligence APIs globally. 

Because Nexus is built on a "Zero-Trust Client Ecosystem", it requires **no backend server** and **no complex API key configurations** to run out of the box.

---

## 🚀 Key Features

*   **Intelligent Auto-Classification**: Just paste your target into the search bar. The built-in regex routing engine instantly detects what type of intelligence is required without manual category selection.
*   **Fully Client-Side Executed**: All data gathering and fetching is done natively from your browser. Data is never passed through intermediary custom proxy servers.
*   **Highly Animated Dynamic UI**: Utilizing Framer Motion, Nexus provides a premium user experience. Glassmorphism overlays, state transitions, and responsive layout animations bring data to life.
*   **Aggregated Intelligence Modules**: Instead of rendering raw JSON, data is beautifully synthesized into dedicated "Result Cards" featuring icons, status badges, and prioritized metric highlighting.
*   **Zero Local State Persistence**: Optimized using `Zustand` for lightning-fast memory management—state is fresh on reload, preventing stale data contamination between target investigations.

---

## 🧩 Core Architecture & Intelligence Modules

Nexus separates concerns into a scalable flow: **Input -> Classification -> Query Services -> UI Render**.

### 1. The Input Classifier (`utils/inputClassifier.js`)
When a target string is entered, an optimized pattern-matching system intercepts the query payload. It uses regex matrices to definitively categorize the format (e.g., distinguishing a Base58 Bitcoin Address from a standard email context, or isolating a raw phone number).

### 2. The Intelligence Handlers (`services/`)
Once classified, the intelligence request is routed to concurrent fetching handlers that bridge to public endpoints:

*   **📡 IP Analyzer (`ip.service.js`)**
    *   **Action**: Determines if an IP is local (RFC 1918) networks or routes it globally.
    *   **Data Returned**: Geographic coordinates, City/Country, ASN Organization identifiers, specific ISP tracking, and Security Flags (Proxy/VPN/Tor detection).
    *   **Provider**: Public IP-Whois.

*   **🌐 Domain Interrogator (`domain.service.js`)**
    *   **Action**: Pulls registration artifacts and performs deep DNS querying.
    *   **Data Returned**: Registrar details, creation/expiration lifecycles, and live DNS records (A, MX, and TXT for SPF/DMARC tracing).
    *   **Provider**: WhoisFreaks (via free tier proxying) & Google DNS-Over-HTTPS.

*   **✉️ Email Validator (`email.service.js`)**
    *   **Action**: Verifies mail server deliverability and hygiene.
    *   **Data Returned**: MX record verification, syntax checks, and Disposable/Burner email network detection.
    *   **Provider**: Debounce / Public Disposables.

*   **💳 Crypto Ledger (`crypto.service.js`)**
    *   **Action**: Traces Blockchain ledgers for specific wallet structures.
    *   **Data Returned**: Exact unspent balances, total transaction counts (sent/received), and live historical participation volume.
    *   **Provider**: Blockchain API.

*   **👤 Username Fingerprinter (`username.service.js`)**
    *   **Action**: Profiles social/developer network footprints.
    *   **Data Returned**: Real names, locations, biological metadata, and associative account linkages.
    *   **Provider**: GitHub Public API (as a scalable proxy for larger social networks).

*   **📱 Telecom Formatter (`phone.service.js`)**
    *   **Action**: Decodes raw telecommunication data.
    *   **Data Returned**: Globally validated origin regions (ISO-3166), line type registrations (Mobile vs Landline vs VOIP), and strict international E.164 formats.
    *   **Provider**: `libphonenumber-js` natively.

*   **🔍 Target Context / Keywords (`keyword.service.js`)**
    *   **Action**: Analyzes unclassified strings/keywords.
    *   **Data Returned**: Extracts global encyclopedic contexts (Wikipedia) alongside associated HackerNews security/developer chatter.

---

## 🛠️ Technology Stack Breakdown

*   **React 19 & Vite**: Selected for maximum rendering velocity and Developer Experience (HMR). No heavy Webpack builds.
*   **Tailwind CSS**: Utility-first architecture allowing for deeply customized, scalable design systems without CSS file bloat. Handled Dark Mode and custom dynamic colors (`bg-darker`, `text-accent`).
*   **Zustand**: Replaces Redux for state management, providing a fractionally small, boilerplate-free global store (`useOsintStore.js`) for the search state and API loader flags.
*   **TanStack React Query**: Manages asynchronous fetching, memory caching of requests, and complex request statuses behind the scenes.
*   **Framer Motion**: The heavy lifter for layout shifting, modal entrances, spring-based interactions, and presence animations.
*   **Lucide React**: Provides the vector iconography engine used heavily across the dashboard.

---

## 📂 Project Structure

```text
nexus-osint/
├── public/                 # Static assets (Favicon, SVG icons)
├── src/
│   ├── components/
│   │   ├── Dashboard/      # Main layout router rendering specific cards
│   │   ├── ResultCards/    # Individual isolated UI components (IPCard, DomainCard, etc.)
│   │   └── SearchBar/      # Highly animated target input interface
│   ├── services/           # Fetch logic for external OSINT APIs
│   ├── store/              # Zustand global state (useOsintStore.js)
│   ├── utils/              # Helper functions (regex classifiers)
│   ├── App.jsx             # Root layout and animated background wrappers
│   └── main.jsx            # Application entrypoint
├── index.html              # Vite HTML template
├── tailwind.config.js      # Custom theme definitions and CSS extensions
└── vite.config.js          # Vite build instructions
```

---

## 💻 Getting Started

### Prerequisites
*   [Node.js](https://nodejs.org/en/) (Version 18+ recommended)
*   npm or yarn

### Local Initialization

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/nexus-osint.git
   cd nexus-osint
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
   *(This will natively install React, Tailwind, Framer Motion, Zustand, and LibPhoneNumber)*

3. **Boot the local development server:**
   ```bash
   npm run dev
   ```

4. **Access the application:**
   Open your browser and navigate to `http://localhost:5173`. 

---

## 🏗️ Expanding & Contributing

Nexus is designed to be easily extensible. To add a new intelligence module (e.g., a Shodan parser or a HaveIBeenPwned API check):
1. Add a new regex classification rule in `src/utils/inputClassifier.js`.
2. Create a new service handler in `src/services/` utilizing `fetch()` to pull data from your OSINT source.
3. Build a new React component inside `src/components/ResultCards/` to handle the data presentation beautifully.
4. Route the new card via the switch statement inside `src/components/Dashboard/Dashboard.jsx`.

---

## ⚠️ Limitations & Notes

*   **Client-Side CORS Restrictions**: Because this is a 100% Client-Side application, some highly valuable OSINT APIs strictly enforce Cross-Origin Resource Sharing (CORS) headers, blocking direct browser requests. Nexus bypasses this where possible by utilizing open/JSONP endpoints, but extending this platform to restricted APIs may require a small backend proxy.
*   **API Rate Limiting**: You are utilizing public endpoints. Subjecting the tool to massive, rapid automated queries will result in your local IP being temporarily rate-limited by providers like GitHub or Wikipedia.

---

## ⚖️ Legal & Disclaimer

**Nexus** is built strictly for educational, research, and defensive security operational purposes. 
The developers do not condone the use of this software for malicious intelligence gathering, doxing, harassment, or infrastructure attacking. Please ensure your intelligence gathering adheres to local compliance standards and the Acceptable Use Policies of the external APIs queried by this tool.

---

*Engineered for modern intelligence workflows.*
