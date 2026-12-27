import { profile } from '@/app/content';
import type { Locale } from '../config';

export const APP_SLUG = '/apps/meeting-po-brief';
export const APP_NAME = 'Meeting PO Brief';
export const LAST_UPDATED_ISO = '2026-12-18';
/** The privacy and security policies change together, the terms have their own date. */
export const POLICIES_UPDATED_ISO = '2026-12-27';
export const SUPPORT_EMAIL = 'support@sprotte.dev';
export const SECURITY_EMAIL = 'security@sprotte.dev';

export type AppPageKey = 'overview' | 'privacy' | 'security' | 'terms';

type Highlight = {
  title: string;
  text: string;
};

type PermissionItem = {
  scope: string;
  access: string;
  purpose: string;
};

type StoredDataCategory = {
  title: string;
  description: string;
  details: string[];
};

type SecurityControlRow = {
  area: string;
  badge: string;
  detail: string;
};

type LegalSection = {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

const en = {
  appBadge: 'Jira Cloud App · Runs on Atlassian',
  nav: {
    label: 'Meeting PO Brief navigation',
    backHome: 'Back to sprotte.dev',
    overview: 'Overview',
    privacy: 'Privacy Policy',
    security: 'Security Policy',
    terms: 'Terms of Service',
  },
  meta: {
    overview: {
      title: `${APP_NAME} - Support & Overview | ${profile.company}`,
      description:
        'Overview, architecture, support contact, security documentation, and legal policies for Meeting PO Brief, a Runs on Atlassian Jira Cloud app by Sprotte Development.',
    },
    privacy: {
      title: `Privacy Policy - ${APP_NAME} | ${profile.company}`,
      description:
        'Privacy Policy for Meeting PO Brief for Jira Cloud by Sprotte Development. 100% native Atlassian Forge app with zero external egress and no tracking.',
    },
    security: {
      title: `Security Policy - ${APP_NAME} | ${profile.company}`,
      description:
        'Security Policy and technical security documentation for Meeting PO Brief for Jira Cloud by Sprotte Development: 100% Runs on Atlassian Forge architecture, asUser() least privilege, Forge SQL encryption and Data Residency, client-side exports, and vulnerability disclosure.',
    },
    terms: {
      title: `Terms of Service (EULA) - ${APP_NAME} | ${profile.company}`,
      description:
        'Terms of Service and End User License Agreement (EULA) for Meeting PO Brief for Jira Cloud by Sprotte Development.',
    },
  },
  common: {
    vendorLabel: 'Vendor',
    vendorValue: `${profile.company} (${profile.name})`,
    contactLabel: 'Support & Privacy Contact',
    securityContactLabel: 'Security Contact',
    platformLabel: 'Platform',
    platformValue: '100% Atlassian Forge (Runs on Atlassian)',
    lastUpdatedLabel: 'Last updated',
    lastUpdatedDate: 'December 18, 2026',
    policiesUpdatedDate: 'December 27, 2026',
    emailSupportSubject: `${APP_NAME} - Support Request`,
    emailPrivacySubject: `${APP_NAME} - Privacy / GDPR Request`,
    emailSecuritySubject: `${APP_NAME} - Security Report`,
    onThisPage: 'On this page',
    documentLabel: 'Document',
  },
  overview: {
    title: APP_NAME,
    subtitle:
      'Structured meeting snapshots and Product Owner decisions, natively inside Jira Cloud.',
    intro:
      'Meeting PO Brief helps product and engineering teams turn Jira boards, JQL scopes, components, and releases into concise frozen meeting briefs with RAG status, issue deltas, and clear @PO decisions.',
    ctaPrivacy: 'Read Privacy Policy',
    ctaSecurity: 'Security Policy',
    ctaTerms: 'Terms of Service',
    highlightsTitle: 'Built for Atlassian Cloud trust',
    highlights: [
      {
        title: 'Runs on Atlassian',
        text: '100% native Atlassian Forge app. No external servers, no external network egress, no third-party data transfers, and no tracking.',
      },
      {
        title: 'Read-only Jira access',
        text: 'Reads Jira issues and user display references strictly on behalf of the signed-in Jira user, respecting your existing Jira permissions.',
      },
      {
        title: 'Site-scoped Forge SQL storage',
        text: 'Stream configurations, frozen meeting snapshots, and @PO decisions stay within your Jira Cloud site and can be deleted anytime.',
      },
    ] satisfies Highlight[],
    highlightsText:
      'Every request, computation, and record stays inside Atlassian Cloud. There is no Sprotte Development server in the loop.',
    architecture: {
      boundaryLabel: 'Atlassian Cloud',
      nodes: [
        { title: 'Your Jira Cloud site', text: 'Boards · JQL · Components · Releases' },
        { title: 'Atlassian Forge runtime', text: 'Meeting PO Brief app logic' },
        { title: 'Forge SQL (Atlassian-hosted)', text: 'Streams · Snapshots · Decisions' },
      ],
      readLabel: 'read-only',
      storeLabel: 'app storage',
      outsideTitle: 'External servers',
      outsideText: 'None: zero external egress',
      scopesLabel: 'Requested scopes',
    },
    preview: {
      caption: 'Illustrative example',
      frozenLabel: 'Frozen brief',
      title: 'Sprint Review · Release 2.4',
      statusLabel: 'RAG status',
      status: 'Amber',
      summaryLabel: 'Executive summary',
      summary:
        'Checkout scope on track. Two payment issues at risk of slipping past the release date.',
      deltaLabel: 'Issue delta since last brief',
      deltas: [
        { value: '+6', label: 'added' },
        { value: '4', label: 'done' },
        { value: '2', label: 'at risk' },
      ],
      decisionLabel: '@PO decision',
      decision: 'Move PAY-212 to Release 2.5, keep the release date.',
    },
    support: {
      eyebrow: 'Support',
      title: 'Need help or have a question?',
      text: 'Whether you have a setup question, spotted a bug, need help with a GDPR data request, or want to share feedback, send an email directly to our support team.',
      responseNote:
        'Support hours: Monday to Friday, 09:00 to 17:00 CET (excluding German public holidays).',
      securityNote: 'For security vulnerability reports or security incidents, contact',
      checklistTitle: 'Helpful details to include',
      checklist: [
        'Your Jira Cloud site URL or organization name (optional)',
        'A short description of the question, issue, or feature request',
        'Steps to reproduce or screenshots, if reporting a bug',
      ],
    },
    legal: {
      eyebrow: 'Documentation & Legal',
      title: 'Marketplace policies & agreements',
      privacyCardTitle: 'Privacy Policy',
      privacyCardText:
        'Full details on our Runs on Atlassian architecture, Forge scopes, Forge SQL data storage, retention, deletion, and GDPR rights.',
      securityCardTitle: 'Security Policy',
      securityCardText:
        'Technical security documentation covering native Forge compute, asUser() least privilege, encryption, Data Residency, application security controls, and vulnerability disclosure.',
      termsCardTitle: 'Terms of Service (EULA)',
      termsCardText:
        'Licensing via the Atlassian Marketplace, availability under Atlassian Cloud/Forge, acceptable use, and limitation of liability.',
      readLink: 'Read document',
    },
  },
  privacy: {
    eyebrow: 'Legal · Data Protection',
    title: 'Privacy Policy',
    subtitle: `Privacy Policy for ${APP_NAME} (Jira Cloud App)`,
    intro: `This Privacy Policy explains how ${profile.company} (${profile.name}) handles data when you install and use ${APP_NAME} in Atlassian Jira Cloud. Because ${APP_NAME} is built 100% natively on Atlassian Forge and qualifies for Atlassian's Runs on Atlassian program, all app code and data remain strictly inside Atlassian Cloud infrastructure.`,
    atAGlance: [
      {
        title: 'No External Servers',
        text: 'Runs 100% natively on Atlassian Forge (Runs on Atlassian).',
      },
      {
        title: 'Zero External Egress',
        text: 'No data leaves Atlassian Cloud, no analytics, and no tracking.',
      },
      {
        title: 'Full Site Control',
        text: 'Delete streams or briefs anytime, or uninstall to remove all data.',
      },
    ] satisfies Highlight[],
    permissionsTitle: 'Atlassian Forge Permissions (Scopes)',
    permissionsIntro: `${APP_NAME} requests only read-only Jira access and Atlassian-hosted app storage. Jira API calls are executed on behalf of the signed-in Jira user, so users only see Jira data they already have permission to view:`,
    permissions: [
      {
        scope: 'read:jira-work',
        access: 'Read-only',
        purpose:
          'Reads Jira issues, boards, projects, components, and releases to generate briefs and issue delta summaries.',
      },
      {
        scope: 'read:jira-user',
        access: 'Read-only',
        purpose:
          'Reads Jira user references (Atlassian accountId and display name) for snapshot authors, tagged @PO decision owners, and issue assignees.',
      },
      {
        scope: 'storage:app',
        access: 'App storage',
        purpose:
          'Stores brief stream configurations, live brief drafts, frozen meeting snapshots, and PO decisions in Atlassian-hosted Forge SQL scoped to your Jira Cloud site.',
      },
    ] satisfies PermissionItem[],
    storedDataTitle: 'Data Stored in Atlassian-Hosted Forge SQL',
    storedDataIntro:
      'All application data is stored exclusively inside Atlassian-hosted Forge SQL storage isolated to your Jira Cloud site:',
    storedData: [
      {
        title: 'Brief Stream Configurations',
        description: 'Settings created by your team to define recurring meeting briefs.',
        details: [
          'Stream name and configuration metadata',
          'Board, JQL, component, and release scope definitions',
          'Configured thresholds and status rules',
        ],
      },
      {
        title: 'Live Brief Drafts',
        description:
          'Unfinished input, saved automatically so it is not lost. Each person has their own draft per stream, and the app shows it only to that person.',
        details: [
          'Draft title, RAG status, and summary text',
          'Added, changed, or removed Product Owner (@PO) decisions',
          'Atlassian accountId of the author and time of the last change',
        ],
      },
      {
        title: 'Frozen Meeting Snapshots',
        description: 'Point-in-time snapshots frozen by your team to document meeting outcomes.',
        details: [
          'Snapshot title, timestamp, and RAG (Red / Amber / Green) status',
          'Executive summary, snapshot issue copies, and meeting-to-meeting delta overviews',
          'Product Owner (@PO) decisions and responses',
        ],
      },
      {
        title: 'Personal Jira References (Stored > 24 Hours)',
        description:
          'To identify people, the app stores only their Atlassian accountId in drafts, frozen snapshots, and PO decisions. Display names are not stored. They are looked up in Jira each time a brief is shown.',
        details: [
          'Atlassian accountId of draft and snapshot authors',
          'Atlassian accountId of tagged @PO decision owners',
          'Atlassian accountId of issue assignees',
        ],
      },
    ] satisfies StoredDataCategory[],
    notStoredTitle: 'What We Do Not Collect or Store',
    notStoredText:
      'Meeting PO Brief does NOT store email addresses, passwords, authentication credentials, or external user profiles. We do not collect usage telemetry, third-party analytics, advertising identifiers, or browser tracking cookies.',
    sections: [
      {
        id: 'controller',
        title: '1. Vendor & Data Controller Contact',
        paragraphs: [
          `${APP_NAME} is provided by ${profile.company} (${profile.name}), Hamburg, Germany ("Vendor", "we", "us").`,
          `For privacy, data protection, or general support inquiries, please contact us at ${SUPPORT_EMAIL} (or ${profile.email} for direct legal and controller correspondence). For security vulnerability reports or security incidents, please contact ${SECURITY_EMAIL}. Within your organization's Jira Cloud site, your organization acts as the data controller for the Jira content processed by the app.`,
        ],
      },
      {
        id: 'architecture',
        title: '2. "Runs on Atlassian" Architecture & Zero External Egress',
        paragraphs: [
          `${APP_NAME} runs 100% natively on Atlassian Forge and is designed for Atlassian's Runs on Atlassian program. All application logic executes within Atlassian's managed cloud runtime.`,
          'There is no external backend server operated by Sprotte Development, no external network egress from the app, no third-party sub-processors beyond Atlassian, no tracking, and no sharing or transfer of your data to third parties. All computations and stored records stay strictly within Atlassian Cloud infrastructure.',
        ],
      },
      {
        id: 'purpose',
        title: '3. Purpose & Legal Basis of Processing',
        paragraphs: [
          'Data is processed exclusively to deliver the core functionality of Meeting PO Brief inside your Jira Cloud site: computing meeting briefs from your Jira scope, saving live drafts, storing frozen snapshots, and recording @PO decisions.',
          'Under the EU General Data Protection Regulation (GDPR), processing takes place on the basis of contract performance (Art. 6(1)(b) GDPR) and legitimate interests in structured project and product documentation (Art. 6(1)(f) GDPR), subject to your organization’s Jira Cloud terms and Atlassian’s Data Processing Addendum.',
        ],
      },
      {
        id: 'retention',
        title: '4. Data Retention & Deletion',
        paragraphs: [
          'Data remains in the Atlassian-hosted Forge SQL storage of your Jira Cloud site only for as long as you keep it in the app:',
        ],
        bullets: [
          'In-app deletion: Authorized users can permanently remove data at any time using the "Delete Stream" or "Delete Frozen Brief" actions directly inside Meeting PO Brief.',
          'Live drafts: When you freeze a brief, the content of your draft is deleted. Only an empty record with your Atlassian accountId and a timestamp remains until the stream is deleted. Deleting a stream deletes the drafts of all people in it.',
          'App uninstallation: When a Jira Site Administrator uninstalls Meeting PO Brief from the Jira Cloud site, Atlassian automatically deletes all app-stored Forge SQL data in accordance with Atlassian Cloud data retention policies.',
        ],
      },
      {
        id: 'security',
        title: '5. Security & Data Residency',
        paragraphs: [
          'Because Meeting PO Brief has no external infrastructure and zero external egress, encryption in transit (TLS) and at rest, tenant isolation, authentication, and Data Residency are governed directly by Atlassian Cloud and Atlassian Forge in accordance with your Jira Cloud plan.',
          'For full technical details on our security architecture, least-privilege controls, supply-chain scanning, and vulnerability disclosure process, please see our dedicated Security Policy.',
        ],
      },
      {
        id: 'rights',
        title: '6. Data Subject Rights (GDPR)',
        paragraphs: [
          'Under the GDPR and applicable data protection laws, affected individuals have the right to request access to, rectification of, or erasure of their personal data, as well as the right to restrict or object to processing and to lodge a complaint with a competent data protection supervisory authority.',
          `Because Sprotte Development operates no external server and has no direct access to data stored inside your Jira Cloud tenant, requests for access, correction, or deletion can be fulfilled directly by your Jira Site Administrator (for example via "Delete Stream", "Delete Frozen Brief", or uninstalling the app). You can also contact us anytime at ${SUPPORT_EMAIL} if you need assistance or have questions.`,
        ],
      },
      {
        id: 'changes',
        title: '7. Changes to This Privacy Policy',
        paragraphs: [
          'We may update this Privacy Policy from time to time to reflect app improvements or legal requirements. The current version and effective date are always published on this page.',
        ],
      },
    ] satisfies LegalSection[],
    relatedLinkLabel: 'Also read: Security Policy',
  },
  security: {
    eyebrow: 'Security & Trust · Documentation',
    title: 'Security Policy',
    subtitle: `Security Documentation & Architecture for ${APP_NAME} (Jira Cloud App)`,
    intro: `This Security Policy describes the technical architecture, least-privilege access model, data protection controls, and vulnerability management practices for ${APP_NAME}. Built 100% natively on Atlassian Forge under the Runs on Atlassian model, ${APP_NAME} runs exclusively on Atlassian-managed infrastructure with zero external servers and zero outbound network egress.`,
    atAGlance: [
      {
        title: '100% Runs on Atlassian',
        text: 'Native Forge compute and Forge SQL storage only. Zero external servers, no Forge Remote, and no Web Triggers.',
      },
      {
        title: 'User-Scoped Least Privilege',
        text: 'All Jira REST API calls run via asUser() with minimal scopes. No asApp() Jira calls and no stored secrets.',
      },
      {
        title: 'Hardened & Zero Logging',
        text: 'Parameterized SQL, escaped JQL, client-side exports, no backend console logging, and pre-release SCA audits.',
      },
    ] satisfies Highlight[],
    controlsTitle: 'Security Architecture & Controls Summary',
    controlsIntro:
      'Key technical guarantees verified for Atlassian Marketplace Privacy & Security review and customer security assessments:',
    controlsHeader: 'security-profile · Atlassian Forge (Runs on Atlassian)',
    controls: [
      {
        area: 'Runtime & Egress',
        badge: 'Zero egress',
        detail:
          '100% native Atlassian Forge compute and Forge SQL storage. Zero external servers, zero outbound network egress, zero third-party analytics or trackers, no Forge Remote, and no Web Triggers.',
      },
      {
        area: 'Jira API Access',
        badge: 'asUser() only',
        detail:
          'Every Jira REST API request runs via asUser(), inheriting the signed-in Jira user permissions exactly. No asApp() Jira calls. Minimal scopes only: read:jira-work, read:jira-user, storage:app.',
      },
      {
        area: 'Credentials & Secrets',
        badge: 'None stored',
        detail:
          'No Personal Access Tokens (PATs), passwords, OAuth credentials, API keys, or shared secrets are ever requested, collected, or stored.',
      },
      {
        area: 'Storage & Residency',
        badge: 'Forge SQL',
        detail:
          'Persisted data stays in Atlassian-hosted Forge SQL with Atlassian Cloud TLS encryption in transit, encryption at rest, and automatic Data Residency alignment with the customer Jira Cloud realm.',
      },
      {
        area: 'Exports',
        badge: 'Client-side only',
        detail:
          'PDF, HTML, and Markdown brief exports are generated entirely client-side inside the user browser and are never transmitted to an external server.',
      },
      {
        area: 'App & Supply-Chain',
        badge: 'Defense in depth',
        detail:
          'Parameterized SQL queries (?), escaped JQL values, strict project-key scoping on all read/write/delete operations, React rendering without innerHTML, no console.* logging in backend resolvers, and automated npm audit SCA scanning before releases.',
      },
    ] satisfies SecurityControlRow[],
    sections: [
      {
        id: 'architecture',
        title: '1. Architecture (100% Runs on Atlassian)',
        paragraphs: [
          `${APP_NAME} is engineered as a 100% native Atlassian Forge application using Atlassian Forge compute and Atlassian-hosted Forge SQL storage exclusively. All backend resolvers and storage operations execute strictly inside Atlassian Cloud.`,
          'Sprotte Development does not operate any external servers, databases, queues, or relay services for the app. The app manifest defines zero outbound network egress permissions, no Forge Remote endpoints, no Web Triggers, and zero third-party analytics, telemetry, or tracking services.',
        ],
        bullets: [
          'Native Forge compute: All server-side application logic runs inside Atlassian-managed Forge functions.',
          'Native Forge SQL storage: All persisted records remain isolated within your Jira Cloud site on Atlassian infrastructure.',
          'Zero external egress: No customer Jira data leaves Atlassian Cloud at any point.',
          'No Forge Remote or Web Triggers: No external callbacks, inbound webhook endpoints, or remote compute backends exist.',
          'No third-party trackers: No analytics scripts, error-tracking SaaS, or external beacons are embedded.',
        ],
      },
      {
        id: 'auth-least-privilege',
        title: '2. Authentication, Authorization & Least Privilege',
        paragraphs: [
          'Authentication and session management are handled natively by Atlassian Jira Cloud and the Atlassian Forge platform. Meeting PO Brief never implements custom password authentication and never asks for external credentials.',
          'All Jira REST API calls are executed strictly via asUser(), inheriting the signed-in Jira user permissions exactly. Users can only read Jira projects, boards, issues, components, releases, and user references that they are already authorized to view in Jira Cloud. No asApp() Jira REST API calls are made.',
        ],
        bullets: [
          'Minimal Forge permission scopes: read:jira-work (read-only Jira work items, boards, projects, components, and releases), read:jira-user (read-only user references), and storage:app (site-isolated Forge SQL app storage).',
          'No write scopes on Jira: The app cannot create, modify, or delete Jira issues or Jira project configurations.',
          'No stored credentials: No Personal Access Tokens (PATs), passwords, OAuth credentials, or shared secrets are collected or stored.',
        ],
      },
      {
        id: 'storage-residency',
        title: '3. Data Storage, Encryption & Data Residency',
        paragraphs: [
          'Persisted application data is limited to what is required to provide Meeting PO Brief inside your Jira Cloud site: brief stream configurations, live brief drafts, frozen meeting snapshots, snapshot issue copies, meeting-to-meeting deltas, and Product Owner (@PO) decisions. To identify people, only their Atlassian accountId is stored, not their display name. All of this data is stored exclusively in Atlassian-hosted Forge SQL.',
          'Encryption in transit (TLS) and encryption at rest are provided and managed by Atlassian Cloud and Atlassian Forge. Tenant isolation between Jira Cloud sites is enforced natively by Forge hosted storage.',
          'Data Residency automatically follows your organization’s Jira Cloud realm through Atlassian Forge hosted storage, with no external replication or vendor-operated storage locations.',
          'Document exports in PDF, HTML, and Markdown formats are generated entirely client-side in the user’s browser. Exported files are never uploaded to or processed by any external server.',
        ],
      },
      {
        id: 'app-security',
        title: '4. Application & Supply-Chain Security Controls',
        paragraphs: [
          'Meeting PO Brief applies defense-in-depth secure coding and dependency management practices across both Forge backend resolvers and the frontend UI:',
        ],
        bullets: [
          'SQL injection prevention: All Forge SQL database statements use parameterized queries (?) with bound values.',
          'JQL injection prevention: Dynamic JQL values are strictly escaped before constructing Jira search queries.',
          'Strict project-key scoping: All read, write, and delete operations enforce strict project-key scoping to prevent cross-project data access or modification.',
          'XSS protection: The user interface uses React rendering without innerHTML or unsafe raw HTML injection.',
          'Zero end-user data logging: Backend Forge resolvers contain no console.* logging statements, ensuring end-user Jira content and personal references are never written to logs.',
          'Supply-chain security (SCA): Automated dependency vulnerability scanning via npm audit is run before releases so known vulnerabilities in third-party packages are identified and remediated prior to deployment.',
        ],
      },
      {
        id: 'deletion-retention',
        title: '5. Data Deletion & Retention',
        paragraphs: [
          'Customers retain full control over application data stored inside their Jira Cloud site:',
        ],
        bullets: [
          'In-app self-service deletion: Authorized users can permanently delete brief streams and individual frozen meeting snapshots directly inside Meeting PO Brief at any time.',
          'Live drafts: Freezing a brief deletes the content of the draft. Deleting a stream deletes all of its drafts.',
          'Automatic cleanup on uninstallation: When a Jira Site Administrator uninstalls Meeting PO Brief, Atlassian automatically deletes all Forge app storage associated with the installation in accordance with Atlassian’s cloud data retention policy.',
          'No off-platform backups: Because Sprotte Development operates no external servers, no secondary copies of customer data exist outside Atlassian Cloud.',
        ],
      },
      {
        id: 'vulnerability-support',
        title: '6. Vulnerability Disclosure, Security Incidents & Support',
        paragraphs: [
          `We welcome responsible disclosure of potential security vulnerabilities from customers, administrators, and security researchers. Please report suspected vulnerabilities or security incidents directly to ${SECURITY_EMAIL} with a description of the issue, reproduction steps, and potential impact.`,
          `For general product questions, configuration help, or privacy inquiries, please contact ${SUPPORT_EMAIL}. Our support hours are Monday to Friday, 09:00 to 17:00 CET (excluding German public holidays).`,
          'Sprotte Development is committed to timely triage, vulnerability remediation, and transparent customer communication aligned with the Atlassian Marketplace Security Bug Fix Policy and Atlassian Security Incident Management guidelines. We kindly ask reporters to allow reasonable time for investigation and patching before public disclosure.',
        ],
      },
    ] satisfies LegalSection[],
    contactBox: {
      title: 'Security & Support Contacts',
      subtitle:
        'Reach the right channel directly for vulnerability reports, incident inquiries, or day-to-day product support.',
      securityLabel: 'Security & Vulnerability Disclosure',
      securityHint: 'Responsible disclosure, security incidents, and security questionnaires',
      supportLabel: 'General Support & Privacy',
      supportHint: 'Product questions, setup assistance, bug reports, and GDPR inquiries',
      hoursLabel: 'Support Hours',
      hoursValue: 'Monday to Friday, 09:00 to 17:00 CET (excluding German public holidays)',
    },
    relatedLinkLabel: 'Also read: Privacy Policy',
  },
  terms: {
    eyebrow: 'Legal · End User License Agreement',
    title: 'Terms of Service (EULA)',
    subtitle: `Terms of Service & End User License Agreement for ${APP_NAME}`,
    intro: `These Terms of Service and End User License Agreement ("Terms") govern the installation and use of ${APP_NAME} ("the App"), a Jira Cloud application developed by ${profile.company} (${profile.name}) ("Vendor", "we", "us"). By installing or using the App via the Atlassian Marketplace, you agree to these Terms on behalf of yourself and your organization.`,
    sections: [
      {
        id: 'license',
        title: '1. License Grant & Atlassian Marketplace',
        paragraphs: [
          'Subject to your compliance with these Terms and the applicable Atlassian Marketplace Terms of Use, we grant you a non-exclusive, non-transferable, non-sublicensable, revocable license to install and use the App within your licensed Atlassian Jira Cloud site(s) solely for your internal business operations.',
          'Subscriptions, user tiers, trials, billing, renewals, cancellations, and refunds (where applicable) are handled through the Atlassian Marketplace in accordance with Atlassian’s Marketplace Terms.',
        ],
      },
      {
        id: 'acceptable-use',
        title: '2. Scope of Use & Restrictions',
        paragraphs: [
          'You remain responsible for how your users configure streams, freeze snapshots, and record decisions in your Jira Cloud instance. You may not:',
        ],
        bullets: [
          'Reverse engineer, decompile, disassemble, or attempt to extract source code from the App, except to the extent permitted by mandatory law.',
          'Resell, rent, lease, sublicense, or make the App available to unauthorized third parties outside your licensed Jira Cloud site.',
          'Use the App in violation of applicable laws or Atlassian’s Acceptable Use Policy.',
        ],
      },
      {
        id: 'availability',
        title: '3. Availability & Atlassian Cloud / Forge Dependency',
        paragraphs: [
          `${APP_NAME} runs 100% natively on the Atlassian Forge platform inside Atlassian Cloud. Availability, uptime, runtime performance, and storage infrastructure therefore depend on Atlassian Cloud and Atlassian Forge services.`,
          'We aim to keep the App reliable and compatible with Jira Cloud updates, but we do not guarantee uninterrupted or error-free operation and are not responsible for outages, changes, or disruptions caused by Atlassian Cloud or Jira APIs.',
        ],
      },
      {
        id: 'privacy',
        title: '4. Data Protection & Privacy',
        paragraphs: [
          'All data processed and stored by the App remains within Atlassian Cloud (Atlassian-hosted Forge SQL). Sprotte Development does not operate external servers for the App and does not access your Jira tenant data.',
          'Details on permissions, stored data, retention, deletion, and GDPR rights are set out in our Privacy Policy, and technical security controls are documented in our Security Policy. Both policies form an integral part of these Terms.',
        ],
      },
      {
        id: 'ip',
        title: '5. Intellectual Property',
        paragraphs: [
          `${profile.company} retains all right, title, and interest in and to ${APP_NAME}, including its software code, design, and documentation. You retain full ownership of all Jira issues, stream configurations, frozen snapshots, and decisions created or stored within your Jira Cloud site.`,
        ],
      },
      {
        id: 'support',
        title: '6. Support & Updates',
        paragraphs: [
          `For support, bug reports, or general inquiries, please contact us at ${SUPPORT_EMAIL} (Monday to Friday, 09:00 to 17:00 CET, excluding German public holidays). For security vulnerability reports, please email ${SECURITY_EMAIL}. We provide reasonable email support on a best-effort basis and may publish updates, bug fixes, or feature improvements through the Atlassian Marketplace and Forge deployment channels.`,
        ],
      },
      {
        id: 'liability',
        title: '7. Warranty Disclaimer & Limitation of Liability',
        paragraphs: [
          'To the maximum extent permitted by applicable law, the App is provided "as is" and "as available" without implied warranties of merchantability, fitness for a particular purpose, or non-infringement.',
          'Our liability is unlimited in cases of intent (Vorsatz), gross negligence (grobe Fahrlässigkeit), culpable injury to life, body, or health, or mandatory statutory liability (such as under the German Product Liability Act).',
          'In cases of slight negligence (leichte Fahrlässigkeit), we are liable only for breaches of essential contractual obligations (Kardinalpflichten) whose fulfillment is essential to the proper execution of the agreement, and liability is limited to foreseeable, contract-typical damages. Any further liability for indirect, incidental, or consequential damages, lost profits, or data loss is excluded to the extent permitted by law.',
        ],
      },
      {
        id: 'termination',
        title: '8. Term & Termination',
        paragraphs: [
          'These Terms apply for as long as the App is installed on your Jira Cloud site. You may terminate your use at any time by uninstalling the App in Jira Cloud and cancelling your Marketplace subscription (if applicable).',
          'We may suspend or discontinue the App or terminate your license if you materially breach these Terms. Upon uninstallation, Atlassian removes stored Forge app data according to Atlassian Cloud retention policies.',
        ],
      },
      {
        id: 'governing-law',
        title: '9. Changes, Governing Law & Contact',
        paragraphs: [
          'We may update these Terms when required by product, platform, or legal changes. Continued use of the App after updated Terms take effect constitutes acceptance of the revised Terms.',
          'These Terms are governed by the laws of the Federal Republic of Germany, excluding the UN Convention on Contracts for the International Sale of Goods (CISG), without prejudice to mandatory statutory rights.',
          `Vendor contact: ${profile.company} (${profile.name}), Hamburg, Germany · Support: ${SUPPORT_EMAIL} · Security: ${SECURITY_EMAIL} · Legal: ${profile.email}.`,
        ],
      },
    ] satisfies LegalSection[],
    relatedLinkLabel: 'Also read: Privacy Policy',
  },
};

export type MeetingPoBriefCopy = typeof en;

const de: MeetingPoBriefCopy = {
  appBadge: 'Jira-Cloud-App · Runs on Atlassian',
  nav: {
    label: 'Meeting PO Brief Navigation',
    backHome: 'Zurück zu sprotte.dev',
    overview: 'Übersicht',
    privacy: 'Datenschutz',
    security: 'Sicherheit',
    terms: 'Nutzungsbedingungen',
  },
  meta: {
    overview: {
      title: `${APP_NAME} - Support & Übersicht | ${profile.company}`,
      description:
        'Übersicht, Architektur, Support-Kontakt, Sicherheitsdokumentation und rechtliche Hinweise für Meeting PO Brief, eine Runs-on-Atlassian-App für Jira Cloud von Sprotte Development.',
    },
    privacy: {
      title: `Datenschutzerklärung - ${APP_NAME} | ${profile.company}`,
      description:
        'Datenschutzerklärung für Meeting PO Brief für Jira Cloud von Sprotte Development. 100 % native Atlassian-Forge-App ohne externen Egress und ohne Tracking.',
    },
    security: {
      title: `Sicherheitsrichtlinie - ${APP_NAME} | ${profile.company}`,
      description:
        'Sicherheitsrichtlinie und technische Sicherheitsdokumentation für Meeting PO Brief für Jira Cloud von Sprotte Development: 100 % Runs-on-Atlassian-Architektur, asUser()-Zugriff nach Least-Privilege-Prinzip, Forge-SQL-Verschlüsselung, Data Residency, lokale Exporte und Schwachstellenmeldung.',
    },
    terms: {
      title: `Nutzungsbedingungen (EULA) - ${APP_NAME} | ${profile.company}`,
      description:
        'Nutzungsbedingungen und Endbenutzer-Lizenzvertrag (EULA) für Meeting PO Brief für Jira Cloud von Sprotte Development.',
    },
  },
  common: {
    vendorLabel: 'Anbieter',
    vendorValue: `${profile.company} (${profile.name})`,
    contactLabel: 'Support- & Datenschutzkontakt',
    securityContactLabel: 'Sicherheitskontakt',
    platformLabel: 'Plattform',
    platformValue: '100 % Atlassian Forge (Runs on Atlassian)',
    lastUpdatedLabel: 'Stand',
    lastUpdatedDate: '18. Dezember 2026',
    policiesUpdatedDate: '27. Dezember 2026',
    emailSupportSubject: `${APP_NAME} - Support-Anfrage`,
    emailPrivacySubject: `${APP_NAME} - Datenschutz- / DSGVO-Anfrage`,
    emailSecuritySubject: `${APP_NAME} - Sicherheitsmeldung`,
    onThisPage: 'Auf dieser Seite',
    documentLabel: 'Dokument',
  },
  overview: {
    title: APP_NAME,
    subtitle:
      'Strukturierte Meeting-Snapshots und Product-Owner-Entscheidungen, nativ in Jira Cloud.',
    intro:
      'Meeting PO Brief hilft Produkt- und Entwicklungsteams dabei, Jira-Boards, JQL-Scopes, Komponenten und Releases in kompakte, eingefrorene Meeting-Briefs mit RAG-Status, Issue-Deltas und klaren @PO-Entscheidungen zu überführen.',
    ctaPrivacy: 'Datenschutzerklärung lesen',
    ctaSecurity: 'Sicherheitsrichtlinie',
    ctaTerms: 'Nutzungsbedingungen',
    highlightsTitle: 'Entwickelt für maximales Vertrauen in Atlassian Cloud',
    highlights: [
      {
        title: 'Runs on Atlassian',
        text: '100 % native Atlassian-Forge-App. Kein externer Server, kein externer Egress, keine Weitergabe an Dritte und kein Tracking.',
      },
      {
        title: 'Nur-Lese-Zugriff auf Jira',
        text: 'Liest Jira-Vorgänge und Benutzerreferenzen ausschließlich im Namen des angemeldeten Jira-Users unter Beachtung bestehender Jira-Berechtigungen.',
      },
      {
        title: 'Site-bezogener Forge-SQL-Speicher',
        text: 'Stream-Konfigurationen, eingefrorene Meeting-Snapshots und @PO-Entscheidungen bleiben in deiner Jira-Cloud-Site und sind jederzeit löschbar.',
      },
    ],
    highlightsText:
      'Jede Anfrage, jede Berechnung und jeder Datensatz bleibt in Atlassian Cloud. Kein Server von Sprotte Development ist beteiligt.',
    architecture: {
      boundaryLabel: 'Atlassian Cloud',
      nodes: [
        { title: 'Deine Jira-Cloud-Site', text: 'Boards · JQL · Komponenten · Releases' },
        { title: 'Atlassian-Forge-Runtime', text: 'App-Logik von Meeting PO Brief' },
        { title: 'Forge SQL (Atlassian-gehostet)', text: 'Streams · Snapshots · Entscheidungen' },
      ],
      readLabel: 'nur lesend',
      storeLabel: 'App-Speicher',
      outsideTitle: 'Externe Server',
      outsideText: 'Keine: kein externer Egress',
      scopesLabel: 'Angeforderte Scopes',
    },
    preview: {
      caption: 'Beispielhafte Darstellung',
      frozenLabel: 'Eingefrorener Brief',
      title: 'Sprint Review · Release 2.4',
      statusLabel: 'RAG-Status',
      status: 'Amber',
      summaryLabel: 'Executive Summary',
      summary:
        'Checkout-Scope im Plan. Zwei Payment-Vorgänge drohen über das Release-Datum zu rutschen.',
      deltaLabel: 'Issue-Delta seit dem letzten Brief',
      deltas: [
        { value: '+6', label: 'neu' },
        { value: '4', label: 'erledigt' },
        { value: '2', label: 'gefährdet' },
      ],
      decisionLabel: '@PO-Entscheidung',
      decision: 'PAY-212 in Release 2.5 verschieben, Release-Datum halten.',
    },
    support: {
      eyebrow: 'Support',
      title: 'Hilfe benötigt oder Fragen zur App?',
      text: 'Ob Einrichtung, Fehlerbericht, DSGVO-Anfrage oder Feedback: Schreib einfach direkt per E-Mail an unser Support-Team.',
      responseNote:
        'Supportzeiten: Montag bis Freitag, 09:00 bis 17:00 Uhr MEZ (außer an deutschen Feiertagen).',
      securityNote: 'Für Schwachstellenmeldungen oder Sicherheitsvorfälle kontaktiere bitte',
      checklistTitle: 'Hilfreiche Angaben für eine schnelle Antwort',
      checklist: [
        'Deine Jira-Cloud-Site-URL oder dein Organisationsname (optional)',
        'Eine kurze Beschreibung deiner Frage, des Problems oder deines Wunsches',
        'Schritte zum Nachstellen oder Screenshots bei einem Fehlerbericht',
      ],
    },
    legal: {
      eyebrow: 'Dokumentation & Rechtliches',
      title: 'Marketplace-Richtlinien & Vereinbarungen',
      privacyCardTitle: 'Datenschutzerklärung (Privacy Policy)',
      privacyCardText:
        'Alle Details zur Runs-on-Atlassian-Architektur, Forge-Berechtigungen, Datenspeicherung in Forge SQL, Aufbewahrung, Löschung und DSGVO-Rechten.',
      securityCardTitle: 'Sicherheitsrichtlinie (Security Policy)',
      securityCardText:
        'Technische Sicherheitsdokumentation zu Forge-Runtime, asUser()-Least-Privilege, Verschlüsselung, Data Residency, Anwendungssicherheit und Schwachstellenmeldung.',
      termsCardTitle: 'Nutzungsbedingungen (Terms / EULA)',
      termsCardText:
        'Lizenzierung über den Atlassian Marketplace, Verfügbarkeit im Rahmen von Atlassian Cloud/Forge, zulässige Nutzung und Haftungsbeschränkung.',
      readLink: 'Dokument öffnen',
    },
  },
  privacy: {
    eyebrow: 'Rechtliches · Datenschutz',
    title: 'Datenschutzerklärung',
    subtitle: `Datenschutzerklärung für ${APP_NAME} (Jira-Cloud-App)`,
    intro: `Diese Datenschutzerklärung erläutert, wie ${profile.company} (${profile.name}) mit Daten bei der Installation und Nutzung von ${APP_NAME} in Atlassian Jira Cloud umgeht. Da ${APP_NAME} zu 100 % nativ auf Atlassian Forge läuft und für das Atlassian-Programm „Runs on Atlassian“ qualifiziert ist, verbleiben sämtliche Berechnungen und Daten ausschließlich innerhalb der Atlassian-Cloud-Infrastruktur.`,
    atAGlance: [
      {
        title: 'Kein externer Server',
        text: 'Läuft zu 100 % nativ auf Atlassian Forge (Runs on Atlassian).',
      },
      {
        title: 'Kein externer Egress',
        text: 'Keine Daten verlassen Atlassian Cloud, keine Analytik und kein Tracking.',
      },
      {
        title: 'Volle Datenkontrolle',
        text: 'Streams oder Briefs jederzeit löschen oder durch Deinstallation entfernen.',
      },
    ],
    permissionsTitle: 'Atlassian-Forge-Berechtigungen (Scopes)',
    permissionsIntro: `${APP_NAME} fordert ausschließlich lesende Jira-Berechtigungen sowie den App-Speicher auf Atlassian Forge an. Alle Abrufe erfolgen im Namen des angemeldeten Jira-Users, sodass bestehende Jira-Projekt- und Vorgangsberechtigungen jederzeit greifen:`,
    permissions: [
      {
        scope: 'read:jira-work',
        access: 'Nur lesend',
        purpose:
          'Liest Jira-Vorgänge, Boards, Projekte, Komponenten und Releases zur Erstellung von Briefs und Issue-Delta-Übersichten.',
      },
      {
        scope: 'read:jira-user',
        access: 'Nur lesend',
        purpose:
          'Liest Jira-Benutzerreferenzen (Atlassian accountId und Anzeigename) für Snapshot-Autoren, getaggte @PO-Decision-Owner und Issue-Assignees.',
      },
      {
        scope: 'storage:app',
        access: 'App-Speicher',
        purpose:
          'Speichert Brief-Stream-Konfigurationen, Live-Entwürfe, eingefrorene Meeting-Snapshots und PO-Entscheidungen im Atlassian-gehosteten Forge-SQL-Speicher deiner Jira-Site.',
      },
    ],
    storedDataTitle: 'Gespeicherte Daten (Atlassian-gehostetes Forge SQL)',
    storedDataIntro:
      'Alle Anwendungsdaten werden ausschließlich im Atlassian-gehosteten Forge-SQL-Speicher gespeichert und sind strikt auf die jeweilige Jira-Cloud-Site isoliert:',
    storedData: [
      {
        title: 'Brief-Stream-Konfigurationen',
        description: 'Einstellungen deines Teams zur Definition wiederkehrender Meeting-Briefs.',
        details: [
          'Stream-Name und Konfigurations-Metadaten',
          'Board-, JQL-, Komponenten- und Release-Scope-Definitionen',
          'Konfigurierte Schwellwerte und Status-Regeln',
        ],
      },
      {
        title: 'Live-Entwürfe',
        description:
          'Noch nicht eingefrorene Eingaben, die automatisch gespeichert werden, damit nichts verloren geht. Jede Person hat pro Stream einen eigenen Entwurf, den die App nur ihr anzeigt.',
        details: [
          'Titel, RAG-Status und Zusammenfassung des Entwurfs',
          'Hinzugefügte, geänderte oder entfernte Product-Owner-Entscheidungen (@PO)',
          'Atlassian accountId der Person und Zeitpunkt der letzten Änderung',
        ],
      },
      {
        title: 'Eingefrorene Meeting-Snapshots',
        description: 'Zeitpunktbezogene Snapshots zur Dokumentation von Meeting-Ergebnissen.',
        details: [
          'Snapshot-Titel, Zeitstempel und RAG-Status (Rot / Gelb / Grün)',
          'Executive Summary, Snapshot-Vorgangskopien und Meeting-zu-Meeting-Deltas',
          'Product-Owner-Entscheidungen (@PO) und Antworten',
        ],
      },
      {
        title: 'Personenbezogene Jira-Referenzen (> 24 Stunden)',
        description:
          'Um Personen zuzuordnen, speichert die App in Entwürfen, Snapshots und PO-Entscheidungen nur deren Atlassian accountId. Anzeigenamen werden nicht gespeichert, sondern bei jeder Anzeige eines Briefs aus Jira abgerufen.',
        details: [
          'Atlassian accountId von Entwurfs- und Snapshot-Autoren',
          'Atlassian accountId getaggter @PO-Decision-Owner',
          'Atlassian accountId von Issue-Assignees',
        ],
      },
    ],
    notStoredTitle: 'Welche Daten NICHT erhoben oder gespeichert werden',
    notStoredText:
      'Meeting PO Brief speichert KEINE E-Mail-Adressen, Passwörter, Zugangsdaten oder externen Benutzerprofile. Es gibt keine Nutzungsanalyse, kein externes Tracking, keine Werbe-IDs und keine Weitergabe von Daten an Dritte.',
    sections: [
      {
        id: 'controller',
        title: '1. Anbieter & Datenschutzkontakt',
        paragraphs: [
          `${APP_NAME} wird bereitgestellt von ${profile.company} (${profile.name}), Hamburg, Deutschland („Anbieter“, „wir“).`,
          `Bei Fragen zum Datenschutz oder für allgemeinen Support erreichst du uns per E-Mail unter ${SUPPORT_EMAIL} (für direkte rechtliche Anfragen an den Verantwortlichen auch unter ${profile.email}). Für Sicherheitsmeldungen oder Schwachstellen wende dich bitte an ${SECURITY_EMAIL}. Innerhalb eurer Jira-Cloud-Instanz bleibt eure Organisation datenschutzrechtlich Verantwortlicher für die in Jira verarbeiteten Inhalte.`,
        ],
      },
      {
        id: 'architecture',
        title: '2. Architektur („Runs on Atlassian“) & kein externer Egress',
        paragraphs: [
          `${APP_NAME} läuft zu 100 % nativ auf Atlassian Forge und ist für das „Runs on Atlassian“-Programm qualifiziert. Die gesamte Anwendungslogik wird innerhalb der von Atlassian betriebenen Cloud-Laufzeitumgebung ausgeführt.`,
          'Es gibt keinen externen Server von Sprotte Development, keinen externen Netzwerk-Egress aus der App, keine weiteren Auftragsverarbeiter außerhalb von Atlassian, kein Tracking und keine Weitergabe von Daten an Dritte. Alle Berechnungen und Daten bleiben innerhalb der Atlassian-Cloud-Infrastruktur.',
        ],
      },
      {
        id: 'purpose',
        title: '3. Zweck & Rechtsgrundlage der Verarbeitung',
        paragraphs: [
          'Die Verarbeitung erfolgt ausschließlich zur Bereitstellung der Funktionen von Meeting PO Brief in eurer Jira-Cloud-Site: Erstellung von Briefs aus eurem Jira-Scope, Speicherung von Live-Entwürfen und eingefrorenen Snapshots sowie Dokumentation von @PO-Entscheidungen.',
          'Rechtsgrundlage nach DSGVO ist die Vertragserfüllung (Art. 6 Abs. 1 lit. b DSGVO) sowie das berechtigte Interesse an einer nachvollziehbaren Produkt- und Meeting-Dokumentation (Art. 6 Abs. 1 lit. f DSGVO) im Rahmen eurer Atlassian-Cloud-Nutzung und des Atlassian Data Processing Addendum.',
        ],
      },
      {
        id: 'retention',
        title: '4. Aufbewahrung & Löschung',
        paragraphs: [
          'Daten bleiben ausschließlich im Forge-SQL-Speicher der jeweiligen Jira-Cloud-Site gespeichert, bis sie gelöscht werden:',
        ],
        bullets: [
          'Löschung in der App: Berechtigte Nutzer können Daten jederzeit direkt in Meeting PO Brief über „Delete Stream“ oder „Delete Frozen Brief“ dauerhaft entfernen.',
          'Live-Entwürfe: Beim Einfrieren eines Briefs wird der Inhalt deines Entwurfs gelöscht. Bis zur Löschung des Streams bleibt nur ein leerer Eintrag mit deiner Atlassian accountId und einem Zeitstempel. Mit einem Stream werden auch die Entwürfe aller Personen darin gelöscht.',
          'Deinstallation der App: Wird Meeting PO Brief von einem Jira-Site-Administrator deinstalliert, löscht Atlassian sämtliche im Forge-SQL-Speicher abgelegten App-Daten gemäß den geltenden Atlassian-Cloud-Aufbewahrungsrichtlinien.',
        ],
      },
      {
        id: 'security',
        title: '5. Datensicherheit & Data Residency',
        paragraphs: [
          'Da Meeting PO Brief ohne externe Infrastruktur und ohne externen Egress betrieben wird, werden Transportverschlüsselung (TLS) und Speicherverschlüsselung, Mandantentrennung, Zugriffskontrolle und Data Residency direkt durch Atlassian Cloud und Atlassian Forge gemäß eurem Jira-Cloud-Tarif gewährleistet.',
          'Ausführliche technische Angaben zur Sicherheitsarchitektur, zu Least-Privilege-Kontrollen, Dependency-Scans und zur Meldung von Schwachstellen findest du in unserer separaten Sicherheitsrichtlinie.',
        ],
      },
      {
        id: 'rights',
        title: '6. Betroffenenrechte (DSGVO)',
        paragraphs: [
          'Betroffene Personen haben nach der DSGVO das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Widerspruch sowie ein Beschwerderecht bei einer zuständigen Datenschutzaufsichtsbehörde.',
          `Da Sprotte Development keinen externen Server betreibt und keinen direkten Zugriff auf Daten innerhalb eurer Jira-Cloud-Instanz hat, können Auskunfts-, Berichtigungs- und Löschwünsche unmittelbar über euren Jira-Site-Administrator umgesetzt werden (z. B. über „Delete Stream“, „Delete Frozen Brief“ oder Deinstallation der App). Bei Fragen oder Unterstützungsbedarf wende dich jederzeit per E-Mail an ${SUPPORT_EMAIL}.`,
        ],
      },
      {
        id: 'changes',
        title: '7. Änderungen dieser Datenschutzerklärung',
        paragraphs: [
          'Wir behalten uns vor, diese Datenschutzerklärung bei Bedarf an technische oder rechtliche Änderungen anzupassen. Die jeweils aktuelle Fassung mit Aktualisierungsdatum ist stets auf dieser Seite abrufbar.',
        ],
      },
    ],
    relatedLinkLabel: 'Siehe auch: Sicherheitsrichtlinie',
  },
  security: {
    eyebrow: 'Sicherheit & Vertrauen · Dokumentation',
    title: 'Sicherheitsrichtlinie',
    subtitle: `Sicherheitsdokumentation & Architektur für ${APP_NAME} (Jira-Cloud-App)`,
    intro: `Diese Sicherheitsrichtlinie beschreibt die technische Architektur, das Least-Privilege-Berechtigungsmodell, die Datensicherheitsmaßnahmen sowie den Umgang mit Schwachstellen für ${APP_NAME}. Da ${APP_NAME} zu 100 % nativ auf Atlassian Forge im Rahmen von „Runs on Atlassian“ entwickelt wurde, laufen Code und Datenspeicherung ausschließlich auf der von Atlassian verwalteten Cloud-Infrastruktur ohne externe Server und ohne ausgehenden Netzwerkverkehr.`,
    atAGlance: [
      {
        title: '100 % Runs on Atlassian',
        text: 'Ausschließlich nativer Forge-Compute und Forge-SQL-Speicher. Keine externen Server, kein Forge Remote und keine Web Triggers.',
      },
      {
        title: 'asUser()-Least-Privilege',
        text: 'Alle Jira-REST-API-Aufrufe laufen über asUser() mit minimalen Scopes. Keine asApp()-Jira-Aufrufe und keine gespeicherten Secrets.',
      },
      {
        title: 'Gehärtet & ohne Logging',
        text: 'Parametrisiertes SQL, escapetes JQL, lokale Exporte im Browser, kein Backend-Console-Logging und SCA-Prüfungen vor Releases.',
      },
    ],
    controlsTitle: 'Sicherheitsarchitektur & Kontrollen im Überblick',
    controlsIntro:
      'Zentrale technische Sicherheitsmerkmale für die Atlassian-Marketplace-Prüfung (Privacy & Security) sowie für interne Sicherheitsbewertungen:',
    controlsHeader: 'security-profile · Atlassian Forge (Runs on Atlassian)',
    controls: [
      {
        area: 'Runtime & Egress',
        badge: 'Kein Egress',
        detail:
          '100 % nativer Atlassian-Forge-Compute und Forge-SQL-Speicher. Keine externen Server, kein ausgehender Netzwerk-Egress, keine Drittanbieter-Analytik oder Tracker, kein Forge Remote und keine Web Triggers.',
      },
      {
        area: 'Jira-API-Zugriff',
        badge: 'Nur asUser()',
        detail:
          'Jeder Jira-REST-API-Aufruf erfolgt über asUser() und übernimmt exakt die Berechtigungen des angemeldeten Jira-Users. Keine asApp()-Jira-Aufrufe. Nur minimale Scopes: read:jira-work, read:jira-user, storage:app.',
      },
      {
        area: 'Zugangsdaten & Secrets',
        badge: 'Keine Speicherung',
        detail:
          'Es werden keinerlei Personal Access Tokens (PATs), Passwörter, OAuth-Zugangsdaten, API-Schlüssel oder Shared Secrets erhoben oder gespeichert.',
      },
      {
        area: 'Speicher & Residency',
        badge: 'Forge SQL',
        detail:
          'Persistierte Daten verbleiben in Atlassian-gehostetem Forge SQL mit Atlassian-Cloud-TLS-Transportverschlüsselung, Speicherverschlüsselung (Encryption at Rest) und automatischer Data-Residency-Ausrichtung an eurer Jira-Cloud-Region.',
      },
      {
        area: 'Exporte',
        badge: 'Nur lokal im Browser',
        detail:
          'PDF-, HTML- und Markdown-Exporte werden vollständig clientseitig im Browser des Nutzers erzeugt und niemals an einen externen Server übertragen.',
      },
      {
        area: 'App- & Supply-Chain',
        badge: 'Defense in Depth',
        detail:
          'Parametrisierte SQL-Abfragen (?), escapete JQL-Werte, strikte Project-Key-Eingrenzung bei allen Lese-, Schreib- und Löschvorgängen, React-Rendering ohne innerHTML, kein console.*-Logging in Backend-Resolvern sowie automatisierte SCA-Prüfungen per npm audit vor Releases.',
      },
    ],
    sections: [
      {
        id: 'architecture',
        title: '1. Architektur (100 % Runs on Atlassian)',
        paragraphs: [
          `${APP_NAME} ist als zu 100 % native Atlassian-Forge-App umgesetzt und nutzt ausschließlich Atlassian-Forge-Compute sowie Atlassian-gehosteten Forge-SQL-Speicher. Alle Backend-Resolver und Datenbankzugriffe laufen strikt innerhalb von Atlassian Cloud.`,
          'Sprotte Development betreibt keine externen Server, Datenbanken, Queues oder Relay-Dienste für die App. Das App-Manifest enthält keine Berechtigungen für ausgehenden Netzwerkverkehr (Zero External Egress), kein Forge Remote, keine Web Triggers und keine Drittanbieter-Analytik oder Tracker.',
        ],
        bullets: [
          'Nativer Forge-Compute: Die gesamte serverseitige Logik läuft in von Atlassian verwalteten Forge-Funktionen.',
          'Nativer Forge-SQL-Speicher: Alle gespeicherten Datensätze bleiben site-isoliert auf Atlassian-Infrastruktur.',
          'Kein externer Egress: Zu keinem Zeitpunkt verlassen Jira-Kundendaten die Atlassian Cloud.',
          'Kein Forge Remote und keine Web Triggers: Es existieren weder externe Remote-Backends noch eingehende Webhook-Endpunkte.',
          'Keine Drittanbieter-Tracker: Es sind keine Analyse-Skripte, externen Telemetrie-Dienste oder Beacons eingebunden.',
        ],
      },
      {
        id: 'auth-least-privilege',
        title: '2. Authentifizierung, Autorisierung & Least Privilege',
        paragraphs: [
          'Authentifizierung und Sitzungsverwaltung werden vollständig durch Atlassian Jira Cloud und die Atlassian-Forge-Plattform übernommen. Meeting PO Brief implementiert keine eigene Passwortanmeldung und fordert keine externen Zugangsdaten an.',
          'Alle Jira-REST-API-Aufrufe erfolgen ausschließlich über asUser() und übernehmen exakt die bestehenden Projekt- und Vorgangsberechtigungen des angemeldeten Jira-Users. Nutzer sehen nur die Jira-Daten, für die sie bereits in Jira Cloud berechtigt sind. Es werden keine asApp()-Aufrufe gegen die Jira-API verwendet.',
        ],
        bullets: [
          'Minimale Forge-Scopes: read:jira-work (nur lesender Zugriff auf Vorgänge, Boards, Projekte, Komponenten und Releases), read:jira-user (nur lesende Benutzerreferenzen) und storage:app (site-isolierter Forge-SQL-App-Speicher).',
          'Keine Jira-Schreibrechte: Die App kann weder Jira-Vorgänge noch Jira-Projektkonfigurationen anlegen, ändern oder löschen.',
          'Keine gespeicherten Zugangsdaten: Es werden keine Personal Access Tokens (PATs), Passwörter, OAuth-Credentials oder Shared Secrets erfasst oder gespeichert.',
        ],
      },
      {
        id: 'storage-residency',
        title: '3. Datenspeicherung, Verschlüsselung & Data Residency',
        paragraphs: [
          'Persistierte Anwendungsdaten beschränken sich auf die für Meeting PO Brief erforderlichen Inhalte: Brief-Stream-Konfigurationen, Live-Entwürfe, eingefrorene Meeting-Snapshots, Snapshot-Vorgangskopien, Meeting-zu-Meeting-Deltas und Product-Owner-Entscheidungen (@PO). Um Personen zuzuordnen, wird nur deren Atlassian accountId gespeichert, nicht der Anzeigename. Alle Daten werden ausschließlich im Atlassian-gehosteten Forge-SQL-Speicher abgelegt.',
          'Die Verschlüsselung bei der Übertragung (TLS) sowie im Ruhezustand (Encryption at Rest) wird direkt von Atlassian Cloud und Atlassian Forge bereitgestellt und verwaltet. Die Mandantentrennung zwischen Jira-Cloud-Sites wird nativ durch den gehosteten Forge-Speicher durchgesetzt.',
          'Data Residency folgt über den gehosteten Forge-Speicher automatisch der Jira-Cloud-Region (Realm) deiner Organisation, ohne externe Replikation oder vom Anbieter betriebene Speicherorte.',
          'Exporte im PDF-, HTML- und Markdown-Format werden vollständig clientseitig im Browser des Nutzers generiert und niemals an einen externen Server gesendet.',
        ],
      },
      {
        id: 'app-security',
        title: '4. Anwendungs- & Supply-Chain-Sicherheitskontrollen',
        paragraphs: [
          'Meeting PO Brief setzt sowohl in den Forge-Backend-Resolvern als auch im Frontend auf mehrstufige Sicherheitsmaßnahmen (Defense in Depth):',
        ],
        bullets: [
          'Schutz vor SQL-Injection: Alle Forge-SQL-Abfragen verwenden ausschließlich parametrisierte Queries (?) mit gebundenen Parametern.',
          'Schutz vor JQL-Injection: Dynamische Werte in JQL-Abfragen werden vor der Ausführung strikt escaped.',
          'Strikte Project-Key-Eingrenzung: Alle Lese-, Schreib- und Löschoperationen erzwingen eine strikte Project-Key-Prüfung, um Zugriffe klar auf das jeweilige Projekt zu begrenzen.',
          'Schutz vor XSS: Die Benutzeroberfläche nutzt sicheres React-Rendering ohne innerHTML oder unsichere Roh-HTML-Injektion.',
          'Kein Logging von Endnutzerdaten: Backend-Resolver enthalten keinerlei console.*-Ausgaben, sodass keine Jira-Inhalte oder Benutzerreferenzen in Logs geschrieben werden.',
          'Supply-Chain-Sicherheit (SCA): Vor Releases wird eine automatisierte Schwachstellenprüfung der Abhängigkeiten (npm audit) durchgeführt, um bekannte Sicherheitslücken in Paketen rechtzeitig zu erkennen und zu beheben.',
        ],
      },
      {
        id: 'deletion-retention',
        title: '5. Datenlöschung & Aufbewahrung',
        paragraphs: [
          'Kunden behalten jederzeit die vollständige Kontrolle über alle in ihrer Jira-Cloud-Site gespeicherten App-Daten:',
        ],
        bullets: [
          'Löschung direkt in der App: Berechtigte Nutzer können Brief-Streams und eingefrorene Meeting-Snapshots jederzeit dauerhaft direkt in Meeting PO Brief löschen.',
          'Live-Entwürfe: Beim Einfrieren eines Briefs wird der Inhalt des Entwurfs gelöscht. Mit einem Stream werden auch alle zugehörigen Entwürfe gelöscht.',
          'Automatische Bereinigung bei Deinstallation: Nach der Deinstallation von Meeting PO Brief durch einen Jira-Site-Administrator löscht Atlassian den zugehörigen Forge-App-Speicher automatisch gemäß den Atlassian-Aufbewahrungsrichtlinien.',
          'Keine externen Backups: Da Sprotte Development keine externen Server betreibt, existieren keine Kopien von Kundendaten außerhalb von Atlassian Cloud.',
        ],
      },
      {
        id: 'vulnerability-support',
        title: '6. Schwachstellenmeldung, Sicherheitsvorfälle & Support',
        paragraphs: [
          `Wir unterstützen eine verantwortungsvolle Offenlegung (Responsible Disclosure) potenzieller Sicherheitslücken durch Kunden, Administratoren und Sicherheitsforschende. Bitte melde vermutete Schwachstellen oder Sicherheitsvorfälle direkt an ${SECURITY_EMAIL} mit einer klaren Beschreibung, Schritten zur Reproduktion und einer Einschätzung der möglichen Auswirkungen.`,
          `Für allgemeine Support-Anfragen, Fragen zur Einrichtung oder Datenschutzanliegen erreichst du uns unter ${SUPPORT_EMAIL}. Unsere Supportzeiten sind Montag bis Freitag, 09:00 bis 17:00 Uhr MEZ (außer an deutschen Feiertagen).`,
          'Sprotte Development verpflichtet sich zu einer zeitnahen Bewertung, Behebung von Sicherheitslücken und transparenten Kundenbenachrichtigung im Einklang mit der Atlassian Marketplace Security Bug Fix Policy sowie den Atlassian-Richtlinien für Security Incident Management. Wir bitten Meldende um einen angemessenen Zeitraum zur Prüfung und Behebung vor einer öffentlichen Bekanntmachung.',
        ],
      },
    ],
    contactBox: {
      title: 'Sicherheits- & Support-Kontakte',
      subtitle:
        'Direkte Kontaktwege für Schwachstellenmeldungen, Sicherheitsvorfälle sowie allgemeinen Produktsupport.',
      securityLabel: 'Sicherheit & Schwachstellenmeldung',
      securityHint: 'Responsible Disclosure, Sicherheitsvorfälle und Sicherheitsfragebögen',
      supportLabel: 'Allgemeiner Support & Datenschutz',
      supportHint: 'Produktfragen, Einrichtung, Fehlerberichte und DSGVO-Anfragen',
      hoursLabel: 'Supportzeiten',
      hoursValue: 'Montag bis Freitag, 09:00 bis 17:00 Uhr MEZ (außer an deutschen Feiertagen)',
    },
    relatedLinkLabel: 'Siehe auch: Datenschutzerklärung',
  },
  terms: {
    eyebrow: 'Rechtliches · Endbenutzer-Lizenzvertrag',
    title: 'Nutzungsbedingungen (EULA)',
    subtitle: `Nutzungsbedingungen & Endbenutzer-Lizenzvertrag für ${APP_NAME}`,
    intro: `Diese Nutzungsbedingungen einschließlich Endbenutzer-Lizenzvertrag („Bedingungen“) regeln die Installation und Nutzung von ${APP_NAME} („App“), einer Jira-Cloud-Anwendung von ${profile.company} (${profile.name}) („Anbieter“, „wir“). Durch die Installation oder Nutzung der App über den Atlassian Marketplace stimmst du diesen Bedingungen für dich bzw. deine Organisation zu.`,
    sections: [
      {
        id: 'license',
        title: '1. Lizenzumfang & Atlassian Marketplace',
        paragraphs: [
          'Vorbehaltlich der Einhaltung dieser Bedingungen sowie der jeweils geltenden Atlassian Marketplace Terms of Use gewähren wir dir ein nicht-exklusives, nicht übertragbares, nicht unterlizenzierbares und widerrufliches Recht zur Installation und Nutzung der App in deinen lizenzierten Atlassian-Jira-Cloud-Instanzen für interne Geschäftszwecke.',
          'Abonnements, Benutzerstufen, Testphasen, Abrechnung, Verlängerungen, Kündigungen und etwaige Erstattungen erfolgen über den Atlassian Marketplace gemäß den Bedingungen von Atlassian.',
        ],
      },
      {
        id: 'acceptable-use',
        title: '2. Zulässige Nutzung & Beschränkungen',
        paragraphs: [
          'Du bist selbst verantwortlich für die Konfiguration von Streams, eingefrorenen Snapshots und dokumentierten Entscheidungen in deiner Jira-Cloud-Instanz. Unzulässig sind insbesondere:',
        ],
        bullets: [
          'Reverse Engineering, Dekompilierung oder der Versuch, den Quellcode der App auszulesen, soweit dies nicht zwingend gesetzlich zulässig ist.',
          'Weiterverkauf, Vermietung, Unterlizenzierung oder Bereitstellung der App für unbefugte Dritte außerhalb deiner lizenzierten Jira-Cloud-Site.',
          'Eine Nutzung entgegen geltendem Recht oder der Atlassian Acceptable Use Policy.',
        ],
      },
      {
        id: 'availability',
        title: '3. Verfügbarkeit & Abhängigkeit von Atlassian Cloud / Forge',
        paragraphs: [
          `${APP_NAME} läuft zu 100 % nativ auf der Atlassian-Forge-Plattform in Atlassian Cloud. Verfügbarkeit, Betriebszeiten, Laufzeitverhalten und Speicherinfrastruktur hängen daher von Atlassian Cloud und den Atlassian-Forge-Diensten ab.`,
          'Wir sind bemüht, die App zuverlässig und kompatibel zu Jira-Cloud-Updates bereitzustellen, garantieren jedoch keine unterbrechungsfreie Verfügbarkeit und haften nicht für Ausfälle oder Änderungen seitens Atlassian Cloud oder der Jira-APIs.',
        ],
      },
      {
        id: 'privacy',
        title: '4. Datenschutz',
        paragraphs: [
          'Alle durch die App verarbeiteten und gespeicherten Daten verbleiben innerhalb von Atlassian Cloud (Atlassian-gehostetes Forge SQL). Sprotte Development betreibt keine externen Server für die App und hat keinen Zugriff auf deine Jira-Mandantendaten.',
          'Einzelheiten zu Berechtigungen, gespeicherten Daten, Aufbewahrung, Löschung und DSGVO-Rechten ergeben sich aus unserer Datenschutzerklärung; technische Sicherheitsmaßnahmen sind in unserer Sicherheitsrichtlinie dokumentiert. Beide Dokumente sind Bestandteil dieser Bedingungen.',
        ],
      },
      {
        id: 'ip',
        title: '5. Geistiges Eigentum',
        paragraphs: [
          `Sämtliche Rechte an ${APP_NAME}, einschließlich Quellcode, Gestaltung und Dokumentation, verbleiben bei ${profile.company}. Alle Rechte an deinen Jira-Vorgängen, Stream-Konfigurationen, eingefrorenen Snapshots und Entscheidungen verbleiben vollständig bei dir bzw. deiner Organisation.`,
        ],
      },
      {
        id: 'support',
        title: '6. Support & Updates',
        paragraphs: [
          `Für Support-Anfragen, Fehlerberichte und Feedback stehen wir per E-Mail unter ${SUPPORT_EMAIL} zur Verfügung (Montag bis Freitag, 09:00 bis 17:00 Uhr MEZ, außer an deutschen Feiertagen). Für Schwachstellenmeldungen wende dich bitte an ${SECURITY_EMAIL}. Support erfolgt nach bestem Bemühen per E-Mail. Updates, Fehlerbehebungen und Weiterentwicklungen können über den Atlassian Marketplace bzw. Atlassian Forge bereitgestellt werden.`,
        ],
      },
      {
        id: 'liability',
        title: '7. Gewährleistung & Haftungsbeschränkung',
        paragraphs: [
          'Die App wird im Rahmen der technischen Möglichkeiten und der Atlassian-Forge-Plattform bereitgestellt; über gesetzliche Ansprüche hinaus übernehmen wir keine weitergehenden Garantien.',
          'Wir haften unbeschränkt bei Vorsatz und grober Fahrlässigkeit, bei schuldhafter Verletzung von Leben, Körper oder Gesundheit sowie nach zwingenden gesetzlichen Vorschriften (insbesondere dem Produkthaftungsgesetz).',
          'Bei leichter Fahrlässigkeit haften wir nur bei Verletzung wesentlicher Vertragspflichten (Kardinalpflichten), deren Erfüllung die ordnungsgemäße Durchführung des Vertrags überhaupt erst ermöglicht, und der Höhe nach begrenzt auf den vertragstypischen, vorhersehbaren Schaden. Eine weitergehende Haftung für mittelbare Schäden, entgangenen Gewinn oder Datenverlust ist ausgeschlossen, soweit gesetzlich zulässig.',
        ],
      },
      {
        id: 'termination',
        title: '8. Laufzeit & Beendigung',
        paragraphs: [
          'Diese Bedingungen gelten für die Dauer der Installation der App in deiner Jira-Cloud-Instanz. Du kannst die Nutzung jederzeit beenden, indem du die App in Jira Cloud deinstallierst und ein etwaiges Abonnement über den Atlassian Marketplace kündigst.',
          'Bei schwerwiegenden Verstößen gegen diese Bedingungen können wir die Lizenz beenden oder den Betrieb der App einstellen. Nach Deinstallation werden gespeicherte Forge-App-Daten durch Atlassian gemäß den Atlassian-Cloud-Aufbewahrungsrichtlinien gelöscht.',
        ],
      },
      {
        id: 'governing-law',
        title: '9. Änderungen, anwendbares Recht & Kontakt',
        paragraphs: [
          'Wir können diese Bedingungen anpassen, wenn produktbezogene, plattformseitige oder rechtliche Änderungen dies erfordern. Die fortgesetzte Nutzung nach Inkrafttreten aktualisierter Bedingungen gilt als Zustimmung.',
          'Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts (CISG), soweit keine zwingenden gesetzlichen Schutzvorschriften entgegenstehen.',
          `Anbieterkontakt: ${profile.company} (${profile.name}), Hamburg, Deutschland · Support: ${SUPPORT_EMAIL} · Sicherheit: ${SECURITY_EMAIL} · Rechtliches: ${profile.email}.`,
        ],
      },
    ],
    relatedLinkLabel: 'Siehe auch: Datenschutzerklärung',
  },
};

const copies: Record<Locale, MeetingPoBriefCopy> = { en, de };

export function getMeetingPoBriefCopy(locale: Locale): MeetingPoBriefCopy {
  return copies[locale];
}
