/**
 * Historical event log for BitDevs Port Harcourt.
 *
 * Edition numbering follows monthly slots from the inaugural month (June 2025 = #1).
 * Paused months (Aug 2025 = #3, Nov 2025 = #6) are counted in the edition sequence
 * but are not listed here since no meetup was held.
 *
 * September 2025 (Edition #4) had two meetups within a single edition slot.
 *
 * The December 2025 Executive Committee Strategy Session is excluded from
 * public listings as it was a closed internal meeting.
 */

export interface BitDevsEvent {
  /** ISO date string (YYYY-MM-DD) */
  date: string;
  /** Display title, e.g. "Socratic Seminar #11" */
  title: string;
  /** Brief topic description for the seminar */
  topic: string;
  /** URL-safe slug for the event detail page, e.g. "socratic-seminar-1" */
  slug: string;
  /** Venue name and address */
  location: string;
  /** Number of attendees */
  attendance?: number;
  /** Total cost display string */
  cost?: string;
  /** Cost breakdown (venue, catering, etc.) */
  costBreakdown?: { label: string; amount: string }[];
  /** Session host / MC */
  host?: string;
  /** URL for the host (e.g. GitHub profile) */
  hostUrl?: string;
  /** Guest speaker or featured contributor */
  guest?: string;
  /** URL for the guest (e.g. GitHub profile) */
  guestUrl?: string;
  /** Sponsor name */
  sponsor?: string;
  /** Full paragraph description of the event */
  description: string;
  /** Key discussion points / bullet items from the session */
  discussions: string[];
}

export const SITE_TITLE = "BitDevsPH — Bitcoin Developers Port Harcourt";
export const SITE_URL = "https://bitdevsph.org";
export const SITE_DESCRIPTION =
  "A Port Harcourt, Nigeria community for Bitcoin research and development.";

/**
 * All public events in reverse chronological order (newest first).
 * Paused months and internal-only sessions are excluded.
 */
export const events: BitDevsEvent[] = [
  {
    date: "2026-04-25",
    title: "Socratic Seminar #11",
    topic: "Ownership & Cryptographic Security",
    slug: "socratic-seminar-11",
    location: "Silicon Delta Innovation Hub, Port Harcourt",
    attendance: undefined,
    cost: "₦105,000",
    costBreakdown: [
      { label: "Venue", amount: "₦65,000" },
      { label: "Catering", amount: "₦40,000" },
    ],
    host: "Chigala",
    hostUrl: "https://github.com/Chigala",
    description:
      "The April seminar addressed the mathematical foundations of Bitcoin ownership. Topics included ECDSA, the Schnorr signature upgrade, and the technical specification of HD Wallets (BIP32/39/44). Chigala guided the group through the nuances of digital signatures and key derivation. The session concluded with an open forum on open-source contributions, identifying specific projects where local developers can begin their journey into Bitcoin core and protocol development.",
    discussions: [
      "ECDSA (Elliptic Curve Digital Signature Algorithm) and how Bitcoin proves ownership",
      "Schnorr signature upgrade — benefits for privacy and multi-signature efficiency",
      "HD Wallet specification deep dive: BIP32, BIP39, and BIP44 derivation paths",
      "Digital signatures and key derivation mechanics",
      "Open forum: identifying open-source Bitcoin projects for local developer contributions",
    ],
  },
  {
    date: "2026-03-28",
    title: "Socratic Seminar #10",
    topic: "Bitcoin Layer 2 & Mining Economics",
    slug: "socratic-seminar-10",
    location: "Silicon Delta Innovation Hub, Port Harcourt",
    attendance: undefined,
    cost: "₦100,000",
    costBreakdown: [
      { label: "Venue", amount: "₦65,000" },
      { label: "Catering", amount: "₦35,000" },
    ],
    host: "Anthony Ushie",
    hostUrl: "https://github.com/Anthonyushie",
    sponsor: "iPayBTC",
    description:
      "The 10th seminar explored the frontier of Bitcoin scalability, specifically looking at the Lightning Network and Stacks. The discussion centered on how Layer 2 solutions preserve Bitcoin's security while enabling high-frequency utility. A second segment focused on Proof-of-Work mining, featuring a documentary on Gridless mining in Kenya. The group discussed ASICs, hashrates, and the potential for Bitcoin mining to transform the renewable energy landscape in Nigeria.",
    discussions: [
      "Lightning Network architecture — payment channels, routing, and capacity management",
      "Stacks as a Bitcoin Layer 2 — smart contracts anchored to Bitcoin's security",
      "How Layer 2 solutions preserve Bitcoin's base layer security model",
      "Proof-of-Work mining economics: ASICs, hashrates, and difficulty adjustments",
      "Documentary screening: Gridless mining operations in Kenya",
      "Bitcoin mining and the renewable energy opportunity in Nigeria",
    ],
  },
  {
    date: "2026-02-28",
    title: "Socratic Seminar #9",
    topic: "Multi-Signature & Collaborative Custody",
    slug: "socratic-seminar-9",
    location: "Silicon Delta Innovation Hub, Port Harcourt",
    attendance: undefined,
    cost: "₦103,550",
    costBreakdown: [
      { label: "Venue", amount: "₦65,000" },
      { label: "Catering", amount: "₦38,550" },
    ],
    host: "Chigala Kingsley",
    hostUrl: "https://github.com/Chigala",
    sponsor: "setdevbtc",
    description:
      "This session focused on the critical security architecture of Multi-Signature wallets. Chigala Kingsley led a deep dive into m-of-n signature schemes, explaining the trade-offs of different custody models. The technical focus included P2SH and SegWit script implementations. Participants engaged in discussions regarding key management, hardware compatibility, and the social layer of collaborative custody. This seminar underscored the community's transition toward institutional-grade security practices.",
    discussions: [
      "Multi-Signature wallet architecture — m-of-n signature schemes",
      "Trade-offs of different custody models (2-of-3, 3-of-5, etc.)",
      "P2SH (Pay-to-Script-Hash) script implementation for multisig",
      "SegWit improvements for multi-signature transactions",
      "Key management strategies and hardware wallet compatibility",
      "The social layer: coordinating signers in collaborative custody setups",
    ],
  },
  {
    date: "2026-01-31",
    title: "Socratic Seminar #8",
    topic: "Community Catch-up & 2026 Strategy",
    slug: "socratic-seminar-8",
    location: "Port Harcourt",
    attendance: 18,
    cost: "₦95,000",
    description:
      "An interactive planning session to review the previous year's educational growth. The community collectively set technical milestones and the Socratic Seminar agenda for the upcoming 2026 calendar year.",
    discussions: [
      "Review of 2025 educational milestones and community growth",
      "Setting the 2026 technical mandate and Socratic Seminar roadmap",
      "Community feedback on seminar format, timing, and content depth",
      "Identifying priority topics: Lightning, Taproot, mining, and protocol development",
    ],
  },
  {
    date: "2025-10-28",
    title: "Socratic Seminar #5",
    topic: "Open Source Ecosystem Opportunities",
    slug: "socratic-seminar-5",
    location: "Port Harcourt",
    attendance: 14,
    cost: "₦75,000",
    description:
      "Dedicated to open-source contribution pathways. Highlighted practical ways local developers could begin reviewing Bitcoin Improvement Proposals (BIPs) and contributing to peripheral libraries and Lightning implementations.",
    discussions: [
      "Introduction to Bitcoin Improvement Proposals (BIPs) and the review process",
      "Contributing to peripheral Bitcoin libraries and tooling",
      "Lightning Network implementations: LND, CLN, Eclair, and LDK",
      "Identifying entry points for first-time open-source contributors",
      "Building a local developer pipeline for Bitcoin protocol work",
    ],
  },
  {
    date: "2025-09-27",
    title: "Socratic Seminar #4b",
    topic: "Building Wallets & UTXOs",
    slug: "socratic-seminar-4b",
    location: "Port Harcourt",
    attendance: 10,
    cost: "₦68,000",
    description:
      "A technical breakdown of the Unspent Transaction Output (UTXO) model. The session contrasted Bitcoin's UTXO approach with traditional account-based blockchain models, detailing how transactions are mapped and verified.",
    discussions: [
      "The UTXO model explained — how Bitcoin tracks ownership without accounts",
      "Contrasting UTXOs with account-based models (e.g. Ethereum)",
      "Transaction construction: inputs, outputs, change addresses, and fees",
      "UTXO management strategies for privacy and cost efficiency",
      "Wallet architecture: how wallets select and spend UTXOs",
    ],
  },
  {
    date: "2025-09-06",
    title: "Socratic Seminar #4",
    topic: "Core Infrastructure: Consensus & Mining",
    slug: "socratic-seminar-4",
    location: "Port Harcourt",
    attendance: 20,
    cost: "₦98,500",
    description:
      "Analyzed the Proof-of-Work (PoW) consensus mechanism in depth. Discussions covered basic node setup operations, the role of miners in transaction validation and network security, and common privacy pitfalls.",
    discussions: [
      "Proof-of-Work consensus mechanism — how Bitcoin achieves distributed agreement",
      "Running a Bitcoin full node: setup, resource requirements, and benefits",
      "The role of miners in transaction validation and block production",
      "Network security: hashrate, 51% attacks, and economic incentives",
      "Common privacy pitfalls when transacting on the Bitcoin network",
    ],
  },
  {
    date: "2025-07-26",
    title: "Socratic Seminar #2",
    topic: "Bitcoin Wallets: Keys, Custody & Privacy",
    slug: "socratic-seminar-2",
    location: "Port Harcourt",
    attendance: 9,
    cost: "₦83,500",
    description:
      "Explored the core tenets of self-custody. The group differentiated between custodial and non-custodial models, examined the basics of public/private key cryptography, and debated operational security practices for individuals.",
    discussions: [
      "Self-custody principles — why 'not your keys, not your coins' matters",
      "Custodial vs. non-custodial wallet models and their trade-offs",
      "Public/private key cryptography fundamentals",
      "Operational security (OpSec) practices for individual Bitcoin holders",
      "Wallet backup strategies: seed phrases, metal backups, and geographic distribution",
    ],
  },
  {
    date: "2025-06-28",
    title: "Socratic Seminar #1",
    topic: "Inaugural Meetup",
    slug: "socratic-seminar-1",
    location: "Opolo Hub, Management Science Department, Rivers State University",
    attendance: 7,
    cost: "₦70,000",
    host: "Anthony Ushie",
    hostUrl: "https://github.com/Anthonyushie",
    guest: "Chigala (Bitscript)",
    guestUrl: "https://github.com/Chigala",
    description:
      "The inaugural gathering served as the foundational bedrock for BitDevs PH. Hosted at the Management Science Department's Opolo Hub at RSU, the session introduced participants to the unique BitDevs culture of non-commercial, technical inquiry. Anthony Ushie facilitated the session, emphasizing the importance of Bitcoin-only education in the region. The agenda covered Bitcoin 101, focusing on decentralization and sound money, followed by a fireside chat with Chigala from Bitscript. This session was instrumental in identifying the community's learning needs and establishing a roadmap for monthly Socratic Seminars.",
    discussions: [
      "Introduction to the BitDevs culture and Socratic Seminar format",
      "Bitcoin 101: decentralization, sound money, and censorship resistance",
      "Fireside chat with Chigala (Bitscript) on Bitcoin development in Nigeria",
      "Identifying the community's learning needs and skill gaps",
      "Establishing the roadmap for monthly Socratic Seminars in Port Harcourt",
    ],
  },
];
