/** Glossary. Pages refer to these by id in their "terms" list. Keep it sorted by term. */
export interface Term {
  id: string;
  term: string;
  /** Long form, for acronyms. */
  expansion?: string;
  definition: string;
}

export const glossary: Term[] = [
  {
    id: 'adas',
    term: 'ADAS',
    expansion: 'Advanced driver assistance systems',
    definition:
      'Functions such as lane keeping and automatic braking that support the driver using cameras, radar and other sensors.',
  },
  {
    id: 'ads',
    term: 'ADS',
    expansion: 'Automated driving system',
    definition:
      'Hardware and software that can perform the whole driving task under defined conditions, without the driver steering or watching the road.',
  },
  {
    id: 'antirollback',
    term: 'Anti-rollback',
    definition:
      'A check that stops an older, correctly signed but vulnerable software version from being installed again.',
  },
  {
    id: 'asil',
    term: 'ASIL',
    expansion: 'Automotive safety integrity level',
    definition:
      'The ISO 26262 classification, from A to D, that sets how much rigour a safety requirement needs. It rates safety risk, not cybersecurity risk.',
  },
  {
    id: 'asset',
    term: 'Asset',
    definition:
      'Something with a cybersecurity property worth protecting, such as a key, a firmware image or a control message.',
  },
  {
    id: 'attackfeasibility',
    term: 'Attack feasibility',
    definition:
      'A rating of how easily an attack path could be carried out. A higher rating means the attack is easier.',
  },
  {
    id: 'attackpath',
    term: 'Attack path',
    definition: 'The set of actions that would realise a threat scenario.',
  },
  {
    id: 'attacksurface',
    term: 'Attack surface',
    definition: 'All the points where someone outside a trust boundary can interact with a system.',
  },
  {
    id: 'attacktree',
    term: 'Attack tree',
    definition: 'A diagram that breaks an attacker goal into alternative and combined sub-goals.',
  },
  {
    id: 'authentication',
    term: 'Authentication',
    definition: 'Proving that a person, device or message is what it claims to be.',
  },
  {
    id: 'authorization',
    term: 'Authorization',
    definition: 'Deciding what an authenticated party is allowed to do.',
  },
  {
    id: 'autosar',
    term: 'AUTOSAR',
    expansion: 'Automotive Open System Architecture',
    definition:
      'An industry partnership that publishes standard software architectures and interfaces for vehicle control units.',
  },
  {
    id: 'ble',
    term: 'BLE',
    expansion: 'Bluetooth Low Energy',
    definition: 'A low-power variant of Bluetooth, often used for phone-as-a-key and accessory links.',
  },
  {
    id: 'ca',
    term: 'CA',
    expansion: 'Certificate authority',
    definition:
      'A trusted party that signs certificates and so vouches for the link between an identity and its public key.',
  },
  {
    id: 'cal',
    term: 'CAL',
    expansion: 'Cybersecurity assurance level',
    definition:
      'A classification that scales how rigorous cybersecurity work should be. It appears as an informative idea in ISO/SAE 21434:2021.',
  },
  {
    id: 'can',
    term: 'CAN',
    expansion: 'Controller area network',
    definition:
      'A shared two-wire bus used across vehicles. Classic CAN has no built-in sender authentication or encryption.',
  },
  {
    id: 'canfd',
    term: 'CAN FD',
    expansion: 'CAN with flexible data rate',
    definition:
      'A CAN version with payloads of up to 64 bytes and a faster data phase, which leaves room for authentication codes.',
  },
  {
    id: 'cmac',
    term: 'CMAC',
    expansion: 'Cipher-based message authentication code',
    definition: 'A message authentication code built from a block cipher such as AES.',
  },
  {
    id: 'csms',
    term: 'CSMS',
    expansion: 'Cybersecurity management system',
    definition:
      'The organisational processes, responsibilities and governance a manufacturer uses to handle cyber risk. UN R155 requires one.',
  },
  {
    id: 'cvd',
    term: 'CVD',
    expansion: 'Coordinated vulnerability disclosure',
    definition:
      'A process in which a finder reports a flaw privately and both sides agree when and how to publish it.',
  },
  {
    id: 'cve',
    term: 'CVE',
    expansion: 'Common Vulnerabilities and Exposures',
    definition: 'A public list that gives each disclosed vulnerability a unique identifier.',
  },
  {
    id: 'cvss',
    term: 'CVSS',
    expansion: 'Common Vulnerability Scoring System',
    definition: 'An open framework for describing the severity of a software vulnerability.',
  },
  {
    id: 'cybersecuritycase',
    term: 'Cybersecurity case',
    definition: 'A structured argument, backed by evidence, that an item is adequately protected.',
  },
  {
    id: 'cybersecurityclaim',
    term: 'Cybersecurity claim',
    definition:
      'A statement about a risk that is retained or shared, and which has to stay true for that decision to hold.',
  },
  {
    id: 'cybersecuritygoal',
    term: 'Cybersecurity goal',
    definition:
      'A top-level cybersecurity requirement for an item, derived from one or more threat scenarios.',
  },
  {
    id: 'damagescenario',
    term: 'Damage scenario',
    definition: 'A harmful consequence for a road user or other stakeholder if an asset is compromised.',
  },
  {
    id: 'debugport',
    term: 'Debug port',
    definition: 'A hardware interface such as JTAG or SWD used in development to inspect and control a chip.',
  },
  {
    id: 'defenseindepth',
    term: 'Defense in depth',
    definition: 'Layering independent controls so that one failure does not expose the whole system.',
  },
  {
    id: 'doip',
    term: 'DoIP',
    expansion: 'Diagnostics over Internet Protocol',
    definition: 'A way to carry diagnostic messages over Ethernet or Wi-Fi, defined in ISO 13400.',
  },
  {
    id: 'domaincontroller',
    term: 'Domain controller',
    definition:
      'A powerful control unit that combines functions for one area, such as the body or driver assistance.',
  },
  {
    id: 'dos',
    term: 'DoS',
    expansion: 'Denial of service',
    definition: 'Making a service or network unavailable, for example by exhausting its bandwidth or memory.',
  },
  {
    id: 'ecu',
    term: 'ECU',
    expansion: 'Electronic control unit',
    definition: 'An embedded computer that controls one or more vehicle functions.',
  },
  {
    id: 'flexray',
    term: 'FlexRay',
    definition: 'A time-triggered network used in some vehicles for functions that need predictable timing.',
  },
  {
    id: 'freshness',
    term: 'Freshness value',
    definition:
      'A counter or timestamp included in message authentication so that an old message cannot be replayed.',
  },
  {
    id: 'fuzzing',
    term: 'Fuzz testing',
    definition:
      'Feeding unexpected or malformed input to software, in a controlled setup, to find crashes and unsafe behaviour.',
  },
  {
    id: 'gateway',
    term: 'Gateway',
    definition:
      'A control unit that connects vehicle networks and decides which messages may cross between them.',
  },
  {
    id: 'gnss',
    term: 'GNSS',
    expansion: 'Global navigation satellite system',
    definition: 'Satellite positioning systems such as GPS, Galileo, GLONASS and BeiDou.',
  },
  {
    id: 'hara',
    term: 'HARA',
    expansion: 'Hazard analysis and risk assessment',
    definition: 'The ISO 26262 activity that identifies hazards caused by malfunctions and assigns ASILs.',
  },
  {
    id: 'hse',
    term: 'HSE',
    expansion: 'Hardware security engine',
    definition:
      'A security subsystem inside some microcontrollers. The name is a product term, so its features vary by chip vendor.',
  },
  {
    id: 'hsm',
    term: 'HSM',
    expansion: 'Hardware security module',
    definition:
      'A protected processor that stores keys and performs cryptography. In a vehicle it is usually a block inside the microcontroller. In a back office it is a dedicated appliance.',
  },
  {
    id: 'idps',
    term: 'IDS',
    expansion: 'Intrusion detection system',
    definition:
      'A function that watches network or host behaviour and reports events that look like an attack. A system that also blocks is called an IDPS.',
  },
  {
    id: 'impact',
    term: 'Impact rating',
    definition:
      'An estimate of how severe a damage scenario would be, judged across safety, financial, operational and privacy harm.',
  },
  {
    id: 'integrity',
    term: 'Integrity',
    definition: 'The property that data has not been changed without authorisation.',
  },
  {
    id: 'item',
    term: 'Item',
    definition:
      'The component or set of components that implements a function at vehicle level and is the subject of the engineering work.',
  },
  {
    id: 'ivi',
    term: 'IVI',
    expansion: 'In-vehicle infotainment',
    definition: 'The screen, audio, navigation and app platform used by the occupants.',
  },
  {
    id: 'leastprivilege',
    term: 'Least privilege',
    definition: 'Giving each user, process or device only the access it needs.',
  },
  {
    id: 'lin',
    term: 'LIN',
    expansion: 'Local interconnect network',
    definition: 'A low-cost, low-speed network for simple devices such as seat motors and switches.',
  },
  {
    id: 'mac',
    term: 'MAC',
    expansion: 'Message authentication code',
    definition:
      'A short value, computed with a shared secret key, that shows a message is unchanged and came from someone holding the key.',
  },
  {
    id: 'macsec',
    term: 'MACsec',
    definition: 'Link-layer protection for Ethernet, defined in IEEE 802.1AE.',
  },
  {
    id: 'mutualauth',
    term: 'Mutual authentication',
    definition: 'Both sides of a connection prove their identity before exchanging data.',
  },
  {
    id: 'obd',
    term: 'OBD-II',
    expansion: 'On-board diagnostics, second generation',
    definition: 'A standard connector and set of services originally introduced for emissions checks.',
  },
  {
    id: 'oem',
    term: 'OEM',
    expansion: 'Original equipment manufacturer',
    definition: 'In the vehicle industry, the vehicle manufacturer.',
  },
  {
    id: 'ota',
    term: 'OTA',
    expansion: 'Over the air',
    definition: 'Delivery of software or data by wireless link instead of a workshop visit.',
  },
  {
    id: 'keyless',
    term: 'PKES',
    expansion: 'Passive keyless entry and start',
    definition: 'A system that unlocks and starts the vehicle when the key is nearby, with no button press.',
  },
  {
    id: 'pki',
    term: 'PKI',
    expansion: 'Public key infrastructure',
    definition:
      "The authorities, certificates, policies and processes that let parties trust each other's public keys.",
  },
  {
    id: 'privacy',
    term: 'Privacy',
    definition: "Protection of people's personal data and their control over how it is used.",
  },
  {
    id: 'replay',
    term: 'Replay',
    definition: 'Capturing a valid message and sending it again later to repeat its effect.',
  },
  {
    id: 'residualrisk',
    term: 'Residual risk',
    definition: 'The risk that remains after treatment.',
  },
  {
    id: 'risktreatment',
    term: 'Risk treatment',
    definition: 'The decision to avoid, reduce, share or retain a risk.',
  },
  {
    id: 'rot',
    term: 'Root of trust',
    definition:
      'A component, usually in hardware, that is trusted by default and on which later checks depend.',
  },
  {
    id: 'rxswin',
    term: 'RXSWIN',
    expansion: 'RX software identification number',
    definition:
      'An identifier for the type-approval-relevant software of a system under a given UN Regulation. It is defined in UN R156.',
  },
  {
    id: 'sbom',
    term: 'SBOM',
    expansion: 'Software bill of materials',
    definition: 'A machine-readable list of the components in a piece of software.',
  },
  {
    id: 'sca',
    term: 'SCA',
    expansion: 'Software composition analysis',
    definition:
      'Automated identification of third-party components and their known vulnerabilities and licences.',
  },
  {
    id: 'sdv',
    term: 'SDV',
    expansion: 'Software-defined vehicle',
    definition: 'A vehicle whose features are largely set by software and can change after sale.',
  },
  {
    id: 'secoc',
    term: 'SecOC',
    expansion: 'Secure onboard communication',
    definition:
      'The AUTOSAR mechanism that adds authentication and freshness information to in-vehicle messages.',
  },
  {
    id: 'secureboot',
    term: 'Secure boot',
    definition: 'A start-up process in which each software stage is verified before it runs.',
  },
  {
    id: 'securediagnostics',
    term: 'Secure diagnostics',
    definition: 'Diagnostic access that needs authentication, authorisation and logging.',
  },
  {
    id: 'secureelement',
    term: 'Secure element',
    definition: 'A separate tamper-resistant chip that stores keys and runs cryptographic operations.',
  },
  {
    id: 'stride',
    term: 'STRIDE',
    definition:
      'A checklist of threat types: spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege.',
  },
  {
    id: 'sums',
    term: 'SUMS',
    expansion: 'Software update management system',
    definition: 'The processes a manufacturer uses to control software updates. UN R156 requires one.',
  },
  {
    id: 'tara',
    term: 'TARA',
    expansion: 'Threat analysis and risk assessment',
    definition: 'A structured method to find threats to an item, rate their risk and decide what to do.',
  },
  {
    id: 'tcu',
    term: 'TCU',
    expansion: 'Telematics control unit',
    definition: 'The control unit with the cellular modem that links the vehicle to backend services.',
  },
  {
    id: 'threatscenario',
    term: 'Threat scenario',
    definition:
      "A possible cause of compromise of an asset's cybersecurity property that would lead to a damage scenario.",
  },
  {
    id: 'tls',
    term: 'TLS',
    expansion: 'Transport Layer Security',
    definition:
      'The protocol that protects most internet connections with authentication, encryption and integrity.',
  },
  {
    id: 'traceability',
    term: 'Traceability',
    definition:
      'The ability to follow links from a risk to its goal, requirement, implementation and test evidence, and back.',
  },
  {
    id: 'trustboundary',
    term: 'Trust boundary',
    definition:
      'A line in a system where data or control passes between parties with different levels of trust.',
  },
  {
    id: 'typeapproval',
    term: 'Type approval',
    definition:
      'Official confirmation that a vehicle type meets the rules, needed before sale in many markets.',
  },
  {
    id: 'uds',
    term: 'UDS',
    expansion: 'Unified diagnostic services',
    definition: 'The diagnostic protocol defined in ISO 14229, used by workshops and factories.',
  },
  {
    id: 'uwb',
    term: 'UWB',
    expansion: 'Ultra-wideband',
    definition:
      'A radio technology that can measure distance precisely, which helps a keyless system resist relay.',
  },
  {
    id: 'v2x',
    term: 'V2X',
    expansion: 'Vehicle to everything',
    definition: 'Communication between a vehicle and other vehicles, roadside equipment, networks or people.',
  },
  {
    id: 'validation',
    term: 'Validation',
    definition: 'Confirming at vehicle level that the cybersecurity goals are adequate and achieved.',
  },
  {
    id: 'verification',
    term: 'Verification',
    definition: 'Confirming that a work product meets its specified requirements.',
  },
  {
    id: 'vsoc',
    term: 'VSOC',
    expansion: 'Vehicle security operations center',
    definition: 'A team and toolset that monitors a fleet and its backend for security events.',
  },
  {
    id: 'vulnerability',
    term: 'Vulnerability',
    definition: 'A weakness that can be exploited as part of an attack path.',
  },
  {
    id: 'zonal',
    term: 'Zonal architecture',
    definition: 'A vehicle layout that groups wiring and control by physical area instead of by function.',
  },
];

export const termById = (id: string): Term => {
  const t = glossary.find((g) => g.id === id);
  if (!t) throw new Error(`Unknown glossary id: ${id}`);
  return t;
};
