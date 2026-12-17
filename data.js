// All portfolio content lives here so pages stay in sync.
window.SITE = {
  name: "Nicole Echague",
  fullName: "Nicole Jancelle Echague",
  short: "Nicole",
  role: "Full-Stack Developer · Finance & Accounting Specialist · Automation Expert · API Integrations",
  location: "Philippines",
  upwork: "upwork.com/freelancers/nicolejancellee",
  github: "github.com/janceellee",
  // Formspree form ID (the part after formspree.io/f/). Blank = the form only prepares a message to copy.
  formId: "mjyroqre",
  availability: "Remote from the Philippines for US and Canadian teams, working EST to PST hours"
};

// The four things Nicole leads with. Each links to the work that proves it.
window.PILLARS = [
  { id: "salesforce", title: "Salesforce", kicker: "CRM development",
    text: "Custom objects, flows, Apex and Experience Cloud portals, built sandbox-first and shipped to production.",
    points: ["Flows, Apex and Lightning components", "Experience Cloud partner portals", "Reports, dashboards and team training"],
    link: "work.html", linkLabel: "Salesforce builds" },
  { id: "ghl", title: "GoHighLevel", kicker: "Marketing CRM",
    text: "Sub-accounts built end to end: pipelines, websites and funnels, AI agents, payments and compliant A2P messaging.",
    points: ["Pipelines, calendars and workflows", "Voice and conversation AI", "A2P 10DLC and Trust Center"],
    link: "systems.html#ghl", linkLabel: "GoHighLevel builds" },
  { id: "web", title: "Web development", kicker: "Design & build",
    text: "Brand-matched websites, funnels and landing pages, connected to a CRM from the first form.",
    points: ["Custom HTML, CSS and JavaScript", "GoHighLevel, WordPress and site builders", "Event and campaign pages"],
    link: "websites.html", linkLabel: "All websites" },
  { id: "api", title: "Automation & APIs", kicker: "Automation expert",
    text: "End-to-end automations that run the business on their own: lead follow-up, alerts, order flags and syncs between CRMs, EHRs, accounting and order systems.",
    points: ["AI assistants with human hand-off", "Triggers, scheduled jobs and workflows", "REST APIs, webhooks, Zapier and Make", "Self-healing syncs with error handling"],
    link: "systems.html#api", linkLabel: "See an integration" }
];

// Every website Nicole has designed and built. Screenshots live in assets/.
window.WEBSITES = [
  { id: "mino", title: "Mino", client: "Physician-led peptide therapy", shot: "assets/site-1b.webp", kind: "salesforce", kindLabel: "Company website",
    blurb: "The WordPress site for a New York peptide therapy clinic. I added the age check and texting consent, and connected its inquiry forms so each one becomes a patient record in Salesforce.",
    tools: ["WordPress", "Custom CSS", "Salesforce"] },
  { id: "belkin", title: "Belkin × Mino", client: "Physician referral program", shot: "assets/site-4b.webp", kind: "salesforce", kindLabel: "Membership website",
    blurb: "A membership website for a New York physician's patients, with sign-up, a patient portal, online payments and monthly billing. I took it over from another developer, finished it and launched it in December 2026.",
    tools: ["WordPress", "WooCommerce", "Payment gateway", "Salesforce"] },
  { id: "backtheblue", title: "Back the Blue", client: "Mino partner campaign", shot: "assets/site-2.webp", kind: "salesforce", kindLabel: "Campaign landing page",
    blurb: "A navy-and-gold campaign page for first responders and their unions, with a scrolling partner bar, radio tie-in and its own intake form.",
    tools: ["HTML/CSS", "Salesforce Sites", "Intake form"] },
  { id: "premier", title: "Premier Health", client: "Mino partner portal", shot: "assets/site-3.webp", kind: "salesforce", kindLabel: "Partner portal",
    blurb: "A co-branded page for an in-person clinic partnership, with services, a doctor profile and visit requests that book straight into the EHR.",
    tools: ["Experience Cloud", "LWC", "EHR booking API"] },
  { id: "babe", title: "B.A.B.E. × Mino", client: "Women's wellness community", shot: "assets/site-5.webp", kind: "salesforce", kindLabel: "Membership site + portal",
    blurb: "A soft, editorial membership site for a women's community, with its own member portal and an on-page assistant.",
    tools: ["Experience Cloud", "Member portal", "Custom typography"] },
  { id: "btoba", title: "BTOBA × Mino", client: "Officers' association", shot: "assets/site-6.webp", kind: "salesforce", kindLabel: "Association program page",
    blurb: "A wellness program page for a bridge and tunnel officers' association, built around the association's own badge and colors.",
    tools: ["Experience Cloud", "Guest flows", "Intake"] },
  { id: "pasba", title: "PA-SBA × Mino", client: "Police union benefit", shot: "assets/site-7.webp", kind: "salesforce", kindLabel: "Member benefit site",
    blurb: "A $0 member benefit site for a police union, with clear cost tiles, QR enrollment and leads routed into Salesforce.",
    tools: ["Website builder", "Email-to-Salesforce", "QR enrollment"] },
  { id: "northport", title: "Northport Wellness × Mino", client: "Practice partner", shot: "assets/site-8.webp", kind: "salesforce", kindLabel: "Practice partner portal",
    blurb: "A portal where a wellness practice sets its own prices, invoices patients and has products shipped to their door.",
    tools: ["Experience Cloud", "Pricing & invoicing", "Video hero"] },
  { id: "marino", title: "The Marino Method × Mino", client: "Wellness practice partner", shot: "assets/site-9.webp", kind: "salesforce", kindLabel: "Partner site + portal",
    blurb: "A dark, editorial site for a wellness practice, with product and order pages, and a private portal where the partner invoices from their own price list.",
    tools: ["Experience Cloud", "Partner portal", "Custom pricing"] },
  { id: "wegotu", title: "We Got U", client: "Full-service marketing agency", shot: "assets/web-wegotu.webp", kind: "ghl", kindLabel: "Agency website + funnels",
    blurb: "GoHighLevel website, funnels and lead-to-booking automation for a full-service marketing agency.",
    tools: ["GoHighLevel", "Funnels", "Calendars"] },
  { id: "goldengoose", title: "Golden Goose", client: "Creator platform", shot: "assets/web-goldengoose.webp", kind: "ghl", kindLabel: "Platform site",
    blurb: "Platform site with pipeline stages, partner onboarding and automated follow-up.",
    tools: ["GoHighLevel", "Pipelines", "Workflows"] },
  { id: "optimizetax", title: "Optimize Tax Pro", client: "Tax preparation software", shot: "assets/web-optimizetax.webp", kind: "ghl", kindLabel: "Marketing site",
    blurb: "Marketing site plus a client-intake pipeline, demo booking and reminder workflows.",
    tools: ["GoHighLevel", "Intake pipeline", "Demo booking"] },
  { id: "fundedva", title: "Funded VA", client: "VA home loans", shot: "assets/web-fundedva.webp", kind: "ghl", kindLabel: "Lead-generation funnel",
    blurb: "Lead-generation funnel with a multi-step eligibility quiz wired into the CRM.",
    tools: ["GoHighLevel", "Quiz funnel", "Lead routing"] },
  { id: "infinite", title: "Infinite Revolution", client: "Overdrive Edition launch", shot: "assets/web-infinite.webp", kind: "ghl", kindLabel: "Product launch page",
    blurb: "Product landing and launch build with automated capture, nurture and hand-off.",
    tools: ["GoHighLevel", "Launch funnel", "Webhooks"] },
  { id: "taxestogo", title: "Taxes To Go", client: "Mobile tax app", shot: "assets/web-taxestogo.webp", kind: "ghl", kindLabel: "CRM + marketing site",
    blurb: "Full CRM and marketing-site build in GoHighLevel: pages, forms, pipelines and follow-up automation.",
    tools: ["GoHighLevel", "Forms", "Automation"] },
  { id: "seminar-va", title: "VA Home Loan Buyer Seminar", client: "Columbus, GA veterans campaign", shot: "assets/web-seminar-va.webp", kind: "campaign", kindLabel: "Event registration",
    blurb: "Event registration page and seminar funnel for a veterans home-buying campaign.",
    tools: ["Eventbrite", "Seminar funnel", "Promotion"] },
  { id: "seminar-fishing", title: "Fishing for Buyers & Sellers", client: "Atlanta real-estate seminar", shot: "assets/web-seminar-fishing.webp", kind: "campaign", kindLabel: "Event registration",
    blurb: "Real-estate seminar registration page and promotion for an Atlanta agent.",
    tools: ["Eventbrite", "Event page", "Promotion"] }
];

window.SITE_KINDS = [
  { id: "all", label: "All websites" },
  { id: "salesforce", label: "Salesforce-connected" },
  { id: "ghl", label: "GoHighLevel" },
  { id: "campaign", label: "Event campaigns" }
];

// Screens from inside client systems (from the 2026 PDF portfolio).
window.SYSTEMS = [
  { group: "ghl", title: "CRM dashboard", text: "Pipeline value, opportunities, contacts, tasks and appointment performance.", shot: "assets/ghl-dashboard.webp" },
  { group: "ghl", title: "Opportunity pipeline", text: "Stage-level sales and fulfillment tracking, with customer names hidden.", shot: "assets/ghl-pipeline-hidden.webp" },
  { group: "ghl", title: "Lead nurture workflow", text: "Lead capture, opportunity creation, booking and follow-up automation.", shot: "assets/ghl-nurture.webp" },
  { group: "api", title: "Webhook CRM routing", text: "Webhook intake with assignment, tagging, email and notification branches.", shot: "assets/ghl-webhook.webp" },
  { group: "ghl", title: "Voice AI receptionist", text: "Voice agent with call objectives, availability and response guidance.", shot: "assets/ghl-voice-ai.webp" },
  { group: "ghl", title: "AI client portal", text: "Onboarding progress, document uploads, training and launch readiness.", shot: "assets/ghl-portal.webp" },
  { group: "ghl", title: "A2P 10DLC registration", text: "Approved brand, campaign and phone registration for compliant SMS.", shot: "assets/ghl-a2p.webp" },
  { group: "ghl", title: "Digital course", text: "Modules, lessons, certificates, pricing and controlled student access.", shot: "assets/ghl-course.webp" },
  { group: "ghl", title: "Conversation AI assistant", text: "Website chat assistant with training, goals, rules and conversation logs.", shot: "assets/ghl-chat-ai.webp" },
  { group: "ghl", title: "Membership offer", text: "Recurring membership with courses, workshops, resources and checkout.", shot: "assets/ghl-membership.webp" },
  { group: "ghl", title: "Invoice management", text: "Draft, due, paid and overdue invoice monitoring and search.", shot: "assets/ghl-invoices-hidden.webp" },
  { group: "ghl", title: "Invoice builder", text: "Business details, payment options, line items, taxes and preview.", shot: "assets/ghl-invoice-builder.webp" },
  { group: "api", title: "Payment integrations", text: "Payment providers for invoices, orders, subscriptions and links.", shot: "assets/ghl-payments.webp" },
  { group: "api", title: "Multi-step automation", text: "Triggers, filters, routing, record updates and downstream actions in Zapier.", shot: "assets/zap-multistep.webp" },
  { group: "api", title: "Invoice and order orchestration", text: "Webhook intake, JavaScript parsing, formatting and order sync.", shot: "assets/zap-orders.webp" },
  { group: "api", title: "Developer API connector", text: "Private authentication, custom actions, mapping and API automation.", shot: "assets/zap-api-connector.webp" },
  { group: "zoho", title: "Financial dashboard", text: "Cash flow, receivables, payables, income and operating-expense reporting.", shot: "assets/zoho-dashboard-hidden.webp" },
  { group: "zoho", title: "Inventory items", text: "Warehouse inventory, stock status, pricing and reorder visibility.", shot: "assets/zoho-inventory-hidden.webp" },
  { group: "zoho", title: "Expense management", text: "Expense tracking across operating accounts and cost categories.", shot: "assets/zoho-expenses-hidden.webp" },
  { group: "zoho", title: "Payments received", text: "Customer payments, invoice application, references and unused balances.", shot: "assets/zoho-payments-hidden.webp" },
  { group: "zoho", title: "A/R aging", text: "Current and overdue balances organized for receivables monitoring.", shot: "assets/zoho-ar-aging-hidden.webp" },
  { group: "zoho", title: "Bank reconciliation", text: "Statement-to-book matching with categorized and unmatched transactions.", shot: "assets/zoho-bankrec-hidden.webp" },
  { group: "zoho", title: "Purchase orders", text: "Supplier orders, delivery dates, open commitments and billed values.", shot: "assets/zoho-po-hidden.webp" },
  { group: "zoho", title: "Inventory adjustments", text: "Quantity corrections, warehouse adjustments and value movements.", shot: "assets/zoho-adjustments-hidden.webp" },
  { group: "zoho", title: "Invoice creation", text: "Customer, payment terms, items, taxes, shipping and invoice preparation.", shot: "assets/zoho-invoice-hidden.webp" },
  { group: "zoho", title: "Profit and loss", text: "Period-based income and expense reporting with account detail.", shot: "assets/zoho-pnl-hidden.webp" }
];

// Every system-to-system connection. two: data moves both ways. c: case study id.
window.INTEGRATIONS = [
  {"from_": "Health records (EHR)", "to": "Salesforce", "two": true, "title": "Patients, visits and orders", "text": "Matches the same person in both systems, creates missing charts and fills in blanks. Shipping notes go back to the provider.", "when": "Every 15 min", "c": "ehr-sync", "group": "data"},
  {"from_": "Warehouse (Extensiv)", "to": "Salesforce", "two": true, "title": "Orders out, tracking back", "text": "Paid orders go to the warehouse. Tracking comes back to the invoice and the customer gets a text.", "when": "Hourly", "c": "fulfillment-switch", "group": "data"},
  {"from_": "Payment gateway", "to": "Salesforce", "two": true, "title": "Card payments on invoices", "text": "Customers pay from a link, and the invoice updates with the result, including declined cards.", "when": "On payment", "c": "invoice-automation", "group": "data"},
  {"from_": "Google Calendar", "to": "Salesforce", "two": true, "title": "Appointments in one calendar", "text": "Bookings made in either place show up together, next to visits from the health records system.", "when": "Twice an hour", "c": "", "group": "data"},
  {"from_": "GoHighLevel", "to": "Salesforce", "two": true, "title": "Moving off GoHighLevel", "text": "Brought over contacts, conversations and invoices, then kept invoices matched while both systems were in use.", "when": "Scheduled sync", "c": "", "group": "data"},
  {"from_": "Twilio", "to": "Salesforce", "two": true, "title": "Calls, texts and voicemail", "text": "A phone panel inside Salesforce. Every call and text is saved on the customer's record.", "when": "Instant", "c": "phone-panel", "group": "talk"},
  {"from_": "RingCentral", "to": "Salesforce", "two": true, "title": "Business line texts and recordings", "text": "Texts, missed calls and call recordings from the office line, with rules for quiet hours.", "when": "Scheduled sync", "c": "sms-guardrails", "group": "talk"},
  {"from_": "Intercom Fin AI", "to": "Salesforce", "two": true, "title": "AI that answers customer texts", "text": "Sends the AI the customer's history, order and invoice, checks its reply, then hands off to the team when needed.", "when": "Instant", "c": "ai-concierge", "group": "talk"},
  {"from_": "AI assistants", "to": "Salesforce", "two": false, "title": "Conversation lookup API", "text": "A secure, read-only API that finds a customer by name, phone or email and returns the full conversation.", "when": "On request", "c": "", "group": "talk"},
  {"from_": "WooCommerce", "to": "Salesforce", "two": false, "title": "Membership sign-ups", "text": "Each website sign-up becomes a customer record, a task and a team alert, with retries if something fails.", "when": "Within minutes", "c": "belkin-membership", "group": "web"},
  {"from_": "Website forms", "to": "Salesforce", "two": false, "title": "Inquiries from every site", "text": "Forms and emails from the company and partner sites land in one place, tagged with where they came from.", "when": "Within minutes", "c": "intake-forms", "group": "web"},
  {"from_": "Referral Rock", "to": "Salesforce", "two": false, "title": "Referral program leads", "text": "New referrals arrive tagged to the program.", "when": "Instant", "c": "intake-forms", "group": "web"},
  {"from_": "Easypromos", "to": "Salesforce", "two": false, "title": "Contest and giveaway entries", "text": "Entries from five promotions become tagged leads, with phone numbers cleaned up.", "when": "Instant", "c": "intake-forms", "group": "web"},
  {"from_": "QR codes", "to": "Salesforce", "two": false, "title": "Scan tracking", "text": "Printed codes pass through a counter before opening the page, so each flyer can be measured.", "when": "Instant", "c": "qr-tracking", "group": "web"},
  {"from_": "GoHighLevel", "to": "NetSuite", "two": false, "title": "Invoices to sales orders", "text": "Zapier and custom JavaScript turned each invoice into a clean order. Step through it below.", "when": "On invoice", "c": "", "group": "data"}
];

window.INTEGRATION_GROUPS = [
  { id: "all", label: "All connections" },
  { id: "data", label: "Data & billing" },
  { id: "talk", label: "Phone, text & AI" },
  { id: "web", label: "Websites & leads" }
];

window.SYSTEM_GROUPS = [
  { id: "all", label: "All screens" },
  { id: "ghl", label: "GoHighLevel" },
  { id: "api", label: "API & Zapier" },
  { id: "zoho", label: "Zoho finance" }
];

// A client integration, step by step (GoHighLevel → Zapier → NetSuite).
window.API_FLOW = [
  { kind: "Trigger", app: "GoHighLevel", title: "Invoice webhook",
    text: "Fires on a new or paid invoice. The payload carries contact details, billing address, invoice number and prefix, issue date and the raw invoice-items block.",
    sample: '{\n  "event": "InvoicePaid",\n  "invoiceNumber": "INV-1042",\n  "issueDate": "2026-09-24",\n  "contact": { "name": "…", "email": "…" },\n  "invoiceItems": "Item: …\\nQty: 2\\nAmount: 149.00 …"\n}' },
  { kind: "Step", app: "Zapier Formatter", title: "Normalize dates",
    text: "Converts the invoice issue date and date of birth to MM/DD/YYYY, the format NetSuite expects.",
    sample: 'issueDate:  2026-09-24  →  09/24/2026\ndateOfBirth: 1990-03-07 →  03/07/1990' },
  { kind: "Step", app: "Zapier Code (JS)", title: "Parse line items",
    text: "Splits the raw invoiceItems text into blocks, pulls name, quantity and amount per line, validates them, and outputs a clean items_json array.",
    sample: 'const blocks = input.invoiceItems.split(/\\n(?=Item:)/);\nconst items = blocks.map(b => ({\n  name: b.match(/Item: (.*)/)[1].trim(),\n  qty: Number(b.match(/Qty: (\\d+)/)[1]),\n  amount: Number(b.match(/Amount: ([\\d.]+)/)[1])\n}));\nreturn { items_json: JSON.stringify(items) };' },
  { kind: "Action", app: "NetSuite", title: "Import order",
    text: "Creates the sales order, mapping name, email, phone, address, order number, order date, date of birth and the parsed line-items JSON.",
    sample: 'POST /record/v1/salesOrder\n{\n  "tranId": "INV-1042",\n  "tranDate": "09/24/2026",\n  "item": { "items": [ … parsed items_json … ] }\n}' }
];

// Client engagements (from the 2026 PDF portfolio).
window.ENGAGEMENTS = [
  { role: "GHL Expert & API Integrations", org: "Golden Goose", when: "2026",
    scope: "GoHighLevel and API integration work for the Golden Goose platform.",
    did: ["Run the GoHighLevel side of the platform: pipelines, workflows, forms and messaging.", "Build API and webhook integrations between GoHighLevel and the platform's other tools.", "Keep data in sync and automations reliable as the platform grows."],
    tools: ["GoHighLevel", "REST APIs", "Webhooks", "Workflows"],
    result: "GoHighLevel and the platform's other tools working from the same synced data." },
  { role: "Salesforce Developer & Systems Specialist", org: "Mino", when: "2026 – Present",
    scope: "Salesforce build-out for a physician-led telehealth clinic in New York: the move onto Salesforce, partner websites and portals, integrations and day-to-day automation.",
    did: ["Led the move onto Salesforce: planned the cutover, trained the team and handled go-live week.", "Designed and launched co-branded partner websites and portals on Experience Cloud, plus campaign pages and updates to the company site.", "Took over a partner's membership website mid-project, then finished and launched it with online payments and monthly billing.", "Moved order fulfillment to a new warehouse partner overnight, with orders and tracking connected through its API.", "Built API integrations with the EHR, phone system, online store and fulfillment partner, and automated lead follow-up, order flags and texting rules.", "Connected an AI assistant that answers patient texts and hands off to the care team, and built a phone and texting panel inside Salesforce on Twilio.", "Automated refill invoicing, with checks that hold anything unusual for a person to review.", "Built a self-cleaning task queue and email alerts for the concierge team, plus a Do Not Disturb setting that every automatic text and email respects."],
    tools: ["Salesforce", "Apex", "Experience Cloud", "Flows", "REST APIs", "Twilio", "Intercom Fin", "WordPress", "WooCommerce", "Zapier"],
    result: "One Salesforce org running intake, partners, memberships, calls, texts, invoicing, orders and follow-up." },
  { role: "Operations & Finance Administrator", finance: true, org: "Bermuda Bulk Gases", when: "Mar 2025 – Jun 2026",
    scope: "Day-to-day finance operations for a bulk-gas distributor: AP, bank reconciliation, procurement and reporting on Zoho Books and Google Sheets, plus GoHighLevel administration.",
    did: ["Owned the full AP cycle: invoice intake, GL coding, approval routing and scheduled vendor payments, reconciled every month-end.", "Ran monthly bank reconciliations, cleared discrepancies and aged items, and kept audit-ready documentation.", "Managed the vendor lifecycle: onboarding, W-9 and payment details, PO tracking and payment-status updates."],
    tools: ["Zoho Books", "Zoho Inventory", "Google Sheets", "GoHighLevel", "SOPs"],
    result: "A clean, current, audit-ready AP function and documented processes the business can run without me." },
  { role: "Finance & Business Operations Specialist", finance: true, org: "Pinnacle Growth Partners", when: "Oct 2025 \u2013 Present \u00b7 Part-time",
    scope: "Day-to-day finance operations for a business consulting firm.",
    did: ["Manage AP schedules, invoice processing, payment coordination, expense claims and corporate card review.", "Run bank and credit card reconciliations and prepare monthly financial reports, expense summaries and cash flow schedules.", "Automate recurring finance workflows with Airtable, Zapier and Excel VBA."],
    tools: ["Zoho Books", "NetSuite", "SAP S/4HANA", "Ramp", "Stripe", "Power BI", "Excel VBA", "Zapier"],
    result: "Current, reconciled books and finance routines that run with less manual work." },
  { role: "GHL CRM & Operations Specialist", org: "We Got U", when: "Mar 2026 – Sep 2026",
    scope: "End-to-end GoHighLevel build and ongoing administration for a service business.",
    did: ["Configured the sub-account from the ground up: pipelines, stages, custom fields, tags, users and permissions.", "Built websites and funnel pages tied to CRM customer journeys, with an automated lead-to-booking flow.", "Set up automated stage movement, task creation and internal notifications so nothing sat idle."],
    tools: ["GoHighLevel", "Funnels", "Workflows", "Calendars", "Email / SMS"],
    result: "One system for pipeline, communication and booking that the team runs without outside help." },
  { role: "GHL CRM & Automation Specialist", org: "Infinite Revolution", when: "Sep 2025 – Mar 2026",
    scope: "Automation and integration layer for an existing GoHighLevel CRM.",
    did: ["Designed the automation backbone: multi-step workflows, triggers and internal notifications across capture, nurture and hand-off.", "Integrated GoHighLevel with external apps through APIs and webhooks for two-way data sync and automated status updates.", "Standardized fields, tags and pipeline stages, cleaned duplicates, and built pipeline and conversion dashboards."],
    tools: ["GoHighLevel", "API / Webhooks", "A2P 10DLC", "Dashboards"],
    result: "Reliable automated data flow and compliant messaging, with reporting leadership can trust." },
  { role: "FP&A Associate", finance: true, org: "Silverline Digital Ventures", when: "Mar 2025 \u2013 Dec 2025 \u00b7 Part-time",
    scope: "Budgeting, forecasting and performance reporting for a digital services company.",
    did: ["Prepared annual budgets, monthly forecasts and budget-versus-actual reports, investigating variances.", "Consolidated data across business units and built management dashboards, KPIs and profitability reports.", "Supported cash flow forecasting and worked with department heads on budget updates."],
    tools: ["Sage Intacct", "Power BI", "Excel modeling", "Ramp", "Airtable"],
    result: "Leadership got a monthly view of spend against plan, with variances explained." },
  { role: "GHL CRM & Web Specialist", org: "Bernard Gooden Real Estate", when: "Jan 2025 – Aug 2025",
    scope: "Full GoHighLevel setup for an individual real-estate agent.",
    did: ["Built and updated websites, landing pages, forms and calls to action connected to CRM journeys.", "Completed A2P 10DLC and Trust Center requirements: consent language, phone setup and email domains.", "Set up lead pipelines, automated follow-up, appointment booking and database-reactivation campaigns."],
    tools: ["GoHighLevel", "Websites / Funnels", "A2P 10DLC", "API / Webhooks"],
    result: "A working lead-to-close system for a solo agent, with reactivation campaigns bringing back old leads." },
  { role: "GHL Systems Specialist", org: "Golden Goose", when: "Jul 2024 – Dec 2024",
    scope: "Pipeline architecture and automation design in GoHighLevel.",
    did: ["Created pipelines and opportunity stages aligned with lead qualification, onboarding and service delivery.", "Configured triggers, workflows, task reminders, notifications, email, SMS, calendars, forms and surveys.", "Completed A2P 10DLC brand and campaign registration, documented processes and delivered walkthroughs."],
    tools: ["GoHighLevel", "Pipelines", "A2P 10DLC", "Surveys / Forms"],
    result: "A structured pipeline and automation set the team could operate confidently." },
  { role: "Finance & Procurement Analyst", finance: true, org: "BluePeak Wholesale Trading", when: "Jun 2024 \u2013 Feb 2025 \u00b7 Part-time",
    scope: "Purchase-to-pay and procurement finance for a wholesale distributor.",
    did: ["Processed purchase-to-pay transactions with three-way matching of POs, goods receipts and invoices.", "Tracked inventory purchases and landed costs, and reconciled supplier statements.", "Built Power BI dashboards for purchasing trends, inventory costs and supplier spend."],
    tools: ["SAP S/4HANA", "SAP Ariba", "Power BI", "Power Query", "BILL"],
    result: "Procurement spend tracked against budget, with clean vendor balances." },
  { role: "GHL CRM & Data Specialist", org: "Optimize Tax Pro", when: "Mar 2024 – Jun 2024",
    scope: "CRM data migration and system configuration for a tax practice.",
    did: ["Consolidated, cleaned, merged and imported client records into GoHighLevel without duplicates.", "Mapped fields, reviewed contact accuracy, maintained tags and stages, and verified complete records.", "Built client-intake pipelines, appointment scheduling, and document-request and reminder workflows."],
    tools: ["GoHighLevel", "Data Migration", "API / Webhooks", "Scheduling"],
    result: "A clean, deduplicated database and an intake process that runs on autopilot." },
  { role: "Finance & Procurement Coordinator", finance: true, org: "Oakwood Property Management", when: "Jan 2024 \u2013 Dec 2024 \u00b7 Part-time",
    scope: "Property finance, vendor payments and procurement for a property manager.",
    did: ["Monitored operating expenses, maintenance budgets, rental income and tenant balances.", "Processed vendor invoices, compared supplier quotes and reconciled vendor statements.", "Prepared monthly property expense, profitability and cash flow reports."],
    tools: ["AppFolio", "QuickBooks Online", "BILL", "Excel", "Google Workspace"],
    result: "Property spend kept within approved budgets with monthly reporting to owners." },
  { role: "Accounting & Financial Reporting Associate", finance: true, org: "Crestline Financial Services", when: "Sep 2023 \u2013 May 2024 \u00b7 Part-time",
    scope: "General ledger, close and reporting for a financial consultancy.",
    did: ["Maintained GL schedules and journal entries and processed AP and AR.", "Performed bank, credit card and balance sheet reconciliations and supported month-end and year-end close.", "Prepared financial statements, trial balances and audit documentation."],
    tools: ["NetSuite", "SAP S/4HANA", "BlackLine", "Dext", "Excel"],
    result: "On-time closes with reconciled balance sheets and audit-ready support." },
  { role: "GHL Systems Specialist", org: "Producers Wealth", when: "Mar 2023 – Sep 2023",
    scope: "Ground-up GoHighLevel build for a financial-services practice.",
    did: ["Configured the sub-account, users, permissions, pipelines and custom fields.", "Built long-term follow-up sequences, appointment reminders and re-engagement campaigns across email and SMS.", "Completed A2P 10DLC registration, email authentication and consent and opt-out handling."],
    tools: ["GoHighLevel", "A2P 10DLC", "Email Auth", "SOPs"],
    result: "A compliant, fully documented CRM a financial team could adopt immediately." },
  { role: "Revenue & Finance Operations Associate", finance: true, org: "Northstar E-Commerce Group", when: "Jun 2022 \u2013 Dec 2023 \u00b7 Part-time",
    scope: "Revenue reconciliation and finance operations for an online retailer.",
    did: ["Reconciled daily sales against Stripe and PayPal settlements, including fees, refunds and chargebacks.", "Investigated gaps between Shopify and the books, and prepared weekly and monthly revenue reconciliations.", "Tracked product costs and gross margins and processed supplier invoices."],
    tools: ["Xero", "Shopify", "Stripe", "PayPal", "Excel"],
    result: "Sales, payouts and the books matched every month." },
  { role: "Junior Accountant / Bookkeeping Assistant", finance: true, org: "Meridian Business Solutions", when: "Jan 2021 \u2013 Aug 2022 \u00b7 Part-time",
    scope: "Bookkeeping and general accounting for a consulting firm.",
    did: ["Recorded daily transactions and journal entries and managed AP and AR.", "Performed monthly bank, credit card and cash reconciliations.", "Helped prepare monthly P&L, balance sheets and expense reports, and followed up on overdue invoices."],
    tools: ["QuickBooks Online", "Hubdoc", "Excel", "Google Sheets"],
    result: "Clean, reconciled books ready for monthly reporting." },
];

window.EDUCATION = [
  { title: "MBA", org: "Master of Business Administration", note: "Graduate degree" },
  { title: "BSBA, Financial Management", org: "Bachelor of Science in Business Administration", note: "Undergraduate degree" },
  { title: "Certified Financial Information Associate", org: "February 2025", note: "Certification" },
  { title: "TOEIC 965", org: "English proficiency", note: "Certification" }
];

window.CATEGORIES = [
  { id: "all", label: "All work" },
  { id: "salesforce", label: "Salesforce builds" },
  { id: "integrations", label: "API integrations" },
  { id: "automation", label: "Automation" },
  { id: "portals", label: "Portals & web" }
];

window.CASES = [
  {
    id: "belkin-membership",
    repo: true,
    title: "Belkin membership website and billing",
    kicker: "WordPress, WooCommerce and Salesforce",
    summary: "A physician's membership website, taken over mid-project and launched with sign-up, a patient portal, online payments and monthly billing, all connected to Salesforce.",
    categories: ["portals", "integrations", "salesforce"],
    released: "2026-12-16",
    status: "Live",
    role: "Lead developer: takeover, integration, payments, launch",
    timeline: "Dec 2026",
    org: "Belkin × Mino, physician referral program",
    stack: ["WordPress", "PHP", "WooCommerce Subscriptions", "Payment gateway", "Apex REST", "JavaScript"],
    metrics: [
      { value: "5 days", label: "from takeover to public launch" },
      { value: "5", label: "membership plans with monthly billing" },
      { value: "3", label: "sign-up paths, all feeding Salesforce" }
    ],
    problem: "The new site had been designed and started by another developer, but sign-ups didn't reach Salesforce, the card form was only a mock-up, and the legal pages still had blanks. The old site was still the one patients saw.",
    approach: [
      "Reviewed every page on desktop and phone, and kept one list of what was unfinished and who had to decide it.",
      "Put my work in a separate plugin, so an update to the original site code couldn't wipe it out.",
      "Tested sign-up, payment, renewal, refund, decline and cancellation on a staging site with test cards.",
      "Installed it on the live site locked, then opened it only after approval, with a switch for each feature."
    ],
    build: [
      { type: "Plugin", name: "WordPress add-on that sends each sign-up to Salesforce and retries if it fails" },
      { type: "Apex", name: "REST endpoint that creates the patient, the concierge task and the team alert" },
      { type: "Billing", name: "Monthly subscriptions whose billing date starts from the first completed visit" },
      { type: "Payments", name: "Payment page, saved cards, receipts and a way to pay a failed renewal" },
      { type: "Portal", name: "Cancellation request in the patient portal, with a backup email" },
      { type: "Apex", name: "Visit invoice that sends itself when the appointment is confirmed" },
      { type: "Access", name: "Limited login and written guide for the concierge" }
    ],
    outcome: [
      "The new site is public, and the old address forwards to its sign-up page.",
      "Membership, first-visit and concierge requests all reach Salesforce without retyping.",
      "Patients can pay online and get a confirmation and a receipt."
    ],
    lesson: "Taking over someone else's build starts with a list, not with code. Knowing what was unfinished, and whose decision it was, is what made a quick launch possible."
  },
  {
    id: "fulfillment-switch",
    repo: true,
    title: "Overnight fulfillment switch",
    kicker: "Warehouse API and scheduled Apex",
    summary: "Moved a clinic's orders from one fulfillment partner to another at midnight, replacing a Zapier hand-off with a direct connection to the new warehouse.",
    categories: ["integrations", "automation", "salesforce"],
    released: "2026-11-14",
    status: "Live",
    role: "Developer: integration, cutover, monitoring",
    timeline: "Nov 2026",
    org: "Mino, telehealth clinic (production org)",
    stack: ["Apex", "REST API", "Scheduled Apex", "Extensiv 3PL", "EHR API"],
    metrics: [
      { value: "12 AM", label: "ET cutover, on a timed switch" },
      { value: "Hourly", label: "tracking sync back to Salesforce" },
      { value: "4× an hour", label: "check for missing addresses" }
    ],
    problem: "The clinic was changing fulfillment partners on a fixed date. Orders went out through Zapier, errors were buried in email, and an order sent to the wrong warehouse could ship twice or not at all.",
    approach: [
      "Built and tested the new connection while the old one kept running.",
      "Put the change on a timed switch, so every order went to one warehouse or the other, never both.",
      "Kept the old tracking feed on for orders already in the old warehouse.",
      "Looked into every held order to find what was missing, then automated the common fixes."
    ],
    build: [
      { type: "Apex", name: "Order sender for the new warehouse API" },
      { type: "Job", name: "One-time midnight cutover switch" },
      { type: "Job", name: "Tracking sync that also sends the patient a shipping text" },
      { type: "Job", name: "Missing addresses filled in from the patient's chart, then the order is resent" },
      { type: "Trigger", name: "Rejected orders become a task with the reason" },
      { type: "Panel", name: "Home page shipping view for each warehouse" }
    ],
    outcome: [
      "Orders moved to the new partner on the planned date.",
      "Tracking comes back to the invoice without anyone copying it.",
      "A held order says what it needs, and some fix themselves."
    ],
    lesson: "The cutover itself went to plan, but the first tracking sync didn't: it hit a platform limit and needed a fix days later. Now I check the first real results of a job, not only that it's scheduled."
  },
  {
    id: "partner-invoicing",
    repo: true,
    title: "Partner pricing and invoicing",
    kicker: "Experience Cloud and Apex",
    summary: "Portals where partner practices invoice their own patients from their own price list, while the clinic keeps control of fulfillment and what each side earns.",
    categories: ["portals", "salesforce", "automation"],
    released: "2026-11-30",
    status: "Live",
    role: "Developer: rules, build, partner setup",
    timeline: "Nov – Dec 2026",
    org: "Mino, telehealth clinic + partner practices",
    stack: ["Experience Cloud", "Lightning Web Components", "Apex", "Price books", "Reports & dashboards"],
    metrics: [
      { value: "Own", label: "price list for each partner that needs one" },
      { value: "2×", label: "a month, payout periods for reporting" },
      { value: "1", label: "invoice builder behind every partner" }
    ],
    problem: "Partner practices wanted to set their own prices and invoice their own patients. The clinic still had to ship the orders and know how much of each payment belonged to whom.",
    approach: [
      "Reused one invoice builder for every partner and moved the differences into settings.",
      "Let partners start from their own price book instead of the clinic's.",
      "Recorded the partner's share and the clinic's share on the invoice itself, so payouts come from a report.",
      "Added an optional review step, where a partner submits an invoice and the clinic sends it."
    ],
    build: [
      { type: "LWC", name: "Partner invoice builder with partner pricing" },
      { type: "Apex", name: "Revenue split saved on each invoice" },
      { type: "Report", name: "Partner payouts grouped by pay period" },
      { type: "Setting", name: "Submit-for-review step, switched on per partner" },
      { type: "Apex", name: "Supply kits added automatically when an order needs them" }
    ],
    outcome: [
      "Partners prepare their own invoices without seeing other partners' patients or prices.",
      "Payout totals come from the invoices instead of a separate spreadsheet.",
      "A new partner's pricing rules are a setup task, not a rebuild."
    ],
    lesson: "When money is shared, save the split on the invoice when it happens. Working it out later from prices that have since changed doesn't hold up."
  },
  {
    id: "patient-email",
    repo: true,
    title: "Patient and partner email sends",
    kicker: "Apex email and opt-outs",
    summary: "One-time announcements sent from Salesforce, one email per person, with the right people left out and every message saved on the record.",
    categories: ["automation", "salesforce"],
    released: "2026-11-02",
    status: "Live",
    role: "Developer: list rules, sending, logging",
    timeline: "Nov – Dec 2026",
    org: "Mino, telehealth clinic (production org)",
    stack: ["Apex", "Email templates", "Activity logging", "Google Sheets"],
    metrics: [
      { value: "633", label: "patients in the first member letter" },
      { value: "1", label: "email per recipient, never a shared CC" },
      { value: "Full", label: "email text saved on each record" }
    ],
    problem: "The clinic needed to write to all of its patients, but nothing in the CRM separated patients from partners, staff and test records, and there was no safe way to send in bulk.",
    approach: [
      "Wrote the exclusion rules down and had the final list approved before anything went out.",
      "Sent a test to the team first, then the real send in small batches.",
      "Added a check that skips anyone who already has the message, after a re-run sent a few people the same notice twice.",
      "Kept email opt-outs separate from Do Not Disturb, so unsubscribing doesn't stop an invoice or shipping update."
    ],
    build: [
      { type: "Apex", name: "Batch sender that skips people already emailed" },
      { type: "List", name: "Rules that leave out partners, staff, test records and duplicates" },
      { type: "Logging", name: "Full email text saved on each person's record" },
      { type: "Field", name: "Separate email opt-out and Do Not Disturb settings" }
    ],
    outcome: [
      "The November member letter went to 633 patients, and a partner offer went to 39 partners.",
      "Anyone on the team can open a record and read exactly what that person was sent.",
      "Opt-outs are recorded on the person's record."
    ],
    lesson: "Never re-run a send to see what went wrong. The check for who already got it belongs in the first version, not the second."
  },
  {
    id: "invoice-automation",
    repo: true,
    title: "Refill and invoice automation",
    kicker: "Scheduled Apex, billing",
    summary: "Refill invoices that draft, check and send themselves, and stop for a person whenever something looks unusual.",
    categories: ["automation", "salesforce"],
    released: "2026-12-15",
    status: "Live",
    role: "Developer — rules, build, rollout",
    timeline: "Nov – Dec 2026",
    org: "Mino, telehealth clinic (production org)",
    stack: ["Scheduled Apex", "Apex triggers", "Queueable jobs", "Invoice builder", "SMS"],
    metrics: [
      { value: "8 AM", label: "ET, refill drafts are created" },
      { value: "3 PM", label: "ET, checked refills start sending" },
      { value: "$0", label: "invoices always wait for review" }
    ],
    problem: "Invoices were built by hand, one at a time. Refills, member pricing and supply kits each had their own rules, so the work was slow and easy to get wrong.",
    approach: [
      "Wrote down the billing team's rules and agreed on which invoices are safe to send without a person.",
      "Let a refill send itself only when its items, quantities and prices match the last paid order.",
      "Left a window between drafting and sending so the billing team can review first.",
      "Held invoices with a $0 total or missing contact details, and paused new ones while an earlier invoice is unpaid."
    ],
    build: [
      { type: "Apex", name: "Auto-send job with the matching and hold rules" },
      { type: "Apex", name: "Member pricing in the invoice builder" },
      { type: "Trigger", name: "Order errors become a task with the reason" },
      { type: "Trigger", name: "Text with a pay link when a card is declined" },
      { type: "Email", name: "Daily billing summary: drafts, unpaid invoices and errors" }
    ],
    outcome: [
      "Routine refills go out without anyone building the invoice.",
      "Billing reviews the exceptions instead of every invoice.",
      "Member pricing is applied by the builder, not from memory."
    ],
    lesson: "Automate the sending last. The rules for when not to send matter more than the send itself."
  },
  {
    id: "ai-concierge",
    repo: true,
    title: "AI texting concierge",
    kicker: "AI agent, SMS, Apex",
    summary: "An AI assistant that answers patient texts and voicemails from approved answers and the patient's own record, then hands off to a person when it should.",
    categories: ["integrations", "automation", "salesforce"],
    released: "2026-12-11",
    status: "Live",
    role: "Developer — integration, rules, testing",
    timeline: "Nov – Dec 2026",
    org: "Mino, telehealth clinic (production org)",
    stack: ["Intercom Fin", "Apex", "REST API", "Twilio", "Platform events"],
    metrics: [
      { value: "49", label: "reviewed Q&As behind its answers" },
      { value: "5 min", label: "for the team to reply first" },
      { value: "8–8", label: "ET answering hours" }
    ],
    problem: "Patients text at all hours with the same questions about orders, visits and invoices. The care team couldn't get to every one quickly, and a generic chatbot wouldn't know the patient or when to stay quiet.",
    approach: [
      "Started with new patients only, then opened it to existing patients after testing.",
      "Gave it approved answers, plus the patient's conversation history, latest order, invoice and visits.",
      "Gave the team five minutes to answer existing patients before the assistant steps in.",
      "Kept it out of conversations a person is already handling, and tagged the team instead."
    ],
    build: [
      { type: "Apex", name: "Connection between Salesforce texting and the AI agent" },
      { type: "Apex", name: "Order, invoice and visit context for each reply" },
      { type: "Rules", name: "Hand-off to the right person for visit changes, billing and late orders" },
      { type: "Apex", name: "Unknown texters and voicemail callers become new leads" },
      { type: "Filter", name: "Checks that stop off-script replies before they are sent" }
    ],
    outcome: [
      "Common questions get an answer during the day without waiting for a free teammate.",
      "Voicemails from existing patients get a text reply if nobody calls back first.",
      "Billing questions go to the billing lead instead of the whole team.",
      "\"Where is my order\" is answered from the patient's latest paid order.",
      "Every hand-off leaves a task, and one teammate's reply closes it for everyone."
    ],
    lesson: "The hard part of an AI assistant isn't getting it to answer. It's teaching it when to stay quiet."
  },
  {
    id: "phone-panel",
    repo: true,
    title: "Phone and texting inside Salesforce",
    kicker: "Twilio, voice, SMS, picture texts",
    summary: "A phone panel in the Salesforce bottom bar where the team calls and texts patients from the clinic's toll-free number, with everything saved on the patient.",
    categories: ["integrations", "salesforce"],
    released: "2026-12-09",
    status: "Live",
    role: "Developer — design, build, migration",
    timeline: "Nov – Dec 2026",
    org: "Mino, telehealth clinic (production org)",
    stack: ["Twilio Voice", "Twilio Messaging", "Apex", "Utility bar", "Webhooks"],
    metrics: [
      { value: "1", label: "panel for calls, texts and voicemail" },
      { value: "Every", label: "call and text filed on the patient" },
      { value: "0", label: "separate phone apps in Salesforce" }
    ],
    problem: "Calls and texts lived in a separate phone system, so the team switched between tools and it wasn't always clear who had said what to a patient.",
    approach: [
      "Moved the clinic's texting to its toll-free number on Twilio, including carrier verification.",
      "Built the panel around how the team works: find a patient by name, then call or text.",
      "Made incoming calls ring for everyone with the panel open, then fall back to other lines and voicemail.",
      "Handled the awkward cases, such as two patients who share one phone number."
    ],
    build: [
      { type: "Panel", name: "Keypad, patient search, text inbox and threads" },
      { type: "Voice", name: "Answer or decline, in-call notes and call recording" },
      { type: "Messaging", name: "Two-way picture texts and file attachments" },
      { type: "Voicemail", name: "Missed calls become a task with audio and transcript" },
      { type: "Logging", name: "Sender's full name on every text, call and email" }
    ],
    outcome: [
      "The team calls and texts without leaving the patient record.",
      "Anyone can see who contacted a patient, when and what was said.",
      "Missed calls turn into call-back tasks instead of a voicemail box to check.",
      "When a line is busy or nobody answers, the panel says so in plain words."
    ],
    lesson: "People forgive a plain screen, but not a missing message. Logging came before looks."
  },
  {
    id: "partner-portals",
    repo: true,
    title: "Co-branded partner portals",
    kicker: "Experience Cloud, 7 sites",
    summary: "A reusable portal template that let a telehealth clinic launch a branded landing page, intake form and patient flow for each new partner in days instead of weeks.",
    categories: ["portals", "salesforce"],
    released: "2026-10-27",
    status: "Live",
    role: "Lead developer — architecture, build, launch, documentation",
    timeline: "Sep – Nov 2026",
    org: "Mino, telehealth clinic (production org)",
    stack: ["Experience Cloud", "Lightning Web Components", "Apex", "Guest user sharing", "Custom domains / CDN", "Google Docs"],
    metrics: [
      { value: "7", label: "partner sites launched" },
      { value: "1", label: "shared template behind all of them" },
      { value: "0", label: "code changes to brand a new partner" }
    ],
    problem: "Every new partner (employers, associations, member groups) needed its own branded page and intake path, and each one was being built by hand. Launches were slow, sites drifted apart, and patient data from each one arrived in a slightly different shape.",
    approach: [
      "Mapped what every partner actually needed: a landing page, an intake form, a booking or invoice path, and a way to track where leads came from.",
      "Built one Experience Cloud template with partner-specific branding (logo, colors, copy) driven by configuration instead of code.",
      "Routed every form into the same patient (lead) object with a partner field, so reporting worked the same across all sites.",
      "Worked out guest user access and sharing rules so public forms could create records without exposing any data."
    ],
    build: [
      { type: "Site", name: "Experience Cloud template with per-partner branding" },
      { type: "LWC", name: "Intake form component with validation and partner tagging" },
      { type: "Apex", name: "Guest-safe controller for creating patient records" },
      { type: "Config", name: "Custom domains on the CDN for each partner URL" },
      { type: "Docs", name: "Step-by-step guide so the team can launch the next partner" }
    ],
    outcome: [
      "Seven partner sites launched, each with its own URL and branding.",
      "Every intake lands in Salesforce tagged with its partner, so the team can see volume per partner.",
      "Partners can now invoice their own patients from the same portal.",
      "A written launch guide means a new partner no longer depends on one person."
    ],
    lesson: "Custom domains on the CDN only accept Experience Cloud sites, which shaped the whole architecture. Finding that limit early saved a rebuild."
  },
  {
    id: "ehr-sync",
    repo: true,
    title: "EHR to Salesforce sync",
    kicker: "REST API, scheduled Apex",
    summary: "A two-way bridge between the clinic's electronic health record and Salesforce, so patients, appointments and orders match in both places without retyping.",
    categories: ["integrations", "salesforce"],
    released: "2026-10-28",
    status: "Live",
    role: "Developer — API design, build, testing",
    timeline: "Oct – Dec 2026",
    org: "Mino, telehealth clinic (production org)",
    stack: ["Apex", "REST API", "Named Credentials", "Scheduled Apex", "Custom metadata"],
    metrics: [
      { value: "15 min", label: "two-way patient sync interval" },
      { value: "0", label: "manual re-entry once live" },
      { value: "733", label: "appointments synced in the October launch" }
    ],
    problem: "Staff were copying appointment and order details by hand from the EHR into Salesforce. That was slow, and every copy was a chance for a typo in a patient record.",
    approach: [
      "Read the EHR API docs and mapped its patient, appointment and billing objects onto Salesforce fields.",
      "Stored credentials in Named Credentials so no secrets live in code.",
      "Ran the first sync as scheduled Apex twice an hour, with each run picking up only what changed.",
      "Extended it to patients in both directions: match the same person, fill in blanks only, and leave uncertain matches to the team.",
      "Built and tested everything in a sandbox before asking for a production key."
    ],
    build: [
      { type: "Apex", name: "API client with retry and error logging" },
      { type: "Apex", name: "Scheduled appointment and order sync" },
      { type: "Apex", name: "Two-way patient matching and chart creation, every 15 minutes" },
      { type: "Apex", name: "Shipping notes written back to the provider's chart" },
      { type: "Metadata", name: "Product/SKU mapping table the team can edit without code" },
      { type: "Tests", name: "Mocked API tests covering success, timeout and bad data" }
    ],
    outcome: [
      "Appointments and orders sync automatically, tested in a sandbox first.",
      "Product mapping lives in configuration, so new SKUs don't need a deploy.",
      "New patients in Salesforce get a chart in the EHR, and new charts come back to Salesforce.",
      "Providers see what was shipped without leaving the EHR."
    ],
    code: { lang: "Apex", title: "Paging through the EHR API", src: "// Follows the EHR's \"next\" links until every page is read.\npublic static List<Object> getAll(String path, Integer maxPages) {\n    List<Object> results = new List<Object>();\n    String next = path + (path.contains('?') ? '&' : '?') + 'limit=' + PAGE_SIZE;\n    Integer pages = 0;\n    while (next != null && pages < maxPages) {\n        Map<String, Object> page = get(next);   // Named Credential callout\n        List<Object> rows = (List<Object>) page.get('results');\n        if (rows != null) results.addAll(rows);\n        next = (String) page.get('next');\n        pages++;\n    }\n    return results;\n}" },
    lesson: "Sync jobs that hold locks on a class block deployments of that class. Pausing and restarting jobs became part of the deploy checklist."
  },
  {
    id: "lead-automation",
    repo: true,
    title: "Speed-to-lead and follow-up flags",
    kicker: "Flows, scheduled jobs",
    summary: "Automations that make sure no new patient waits too long for a reply and no unfinished order gets forgotten.",
    categories: ["automation", "salesforce"],
    released: "2026-10-29",
    status: "Live",
    role: "Developer — requirements, build, rollout",
    timeline: "Oct 2026",
    org: "Mino, telehealth clinic (production org)",
    stack: ["Record-triggered Flows", "Scheduled Apex", "List views", "Reports & dashboards"],
    metrics: [
      { value: "3", label: "automations shipped" },
      { value: "Hourly", label: "stale-lead and order sweep" },
      { value: "0", label: "duplicate sends after launch" }
    ],
    problem: "New leads sometimes sat untouched, and orders that stalled halfway (missing payment, missing details) had no owner. The team only noticed when a patient complained.",
    approach: [
      "Defined exact rules with the clinic: what counts as needing follow-up, and after how long.",
      "Built a Needs Follow-up flag and an Incomplete Order flag that set themselves and clear themselves.",
      "Put flagged records into list views the team checks every morning.",
      "Checked historical records before turning it on, so old orders that had already been handled were not flagged again."
    ],
    build: [
      { type: "Flow", name: "Speed-to-lead routing and first-touch timer" },
      { type: "Apex", name: "Scheduled job that flags stale leads" },
      { type: "Apex", name: "Incomplete-order detector" },
      { type: "Views", name: "Team list views and a dashboard for follow-ups" }
    ],
    outcome: [
      "Every stalled lead or order now shows up in one list with a clear owner.",
      "Rolled out without re-sending anything to patients who had already been contacted.",
      "The team works from a queue instead of from memory."
    ],
    lesson: "Before turning on any automation that messages people, check which records already got that message by hand."
  },
  {
    id: "intake-forms",
    repo: true,
    title: "Website intake to Salesforce",
    kicker: "Web forms, lead capture",
    summary: "Connected outside websites and online stores to Salesforce so every inquiry becomes a tracked patient record, including in HIPAA-sensitive flows.",
    categories: ["integrations", "portals"],
    released: "2026-10-29",
    status: "Live",
    role: "Developer — form design, integration, QA",
    timeline: "Oct – Dec 2026",
    org: "Mino, telehealth clinic + partner sites",
    stack: ["Salesforce Sites", "Visualforce", "Email-to-record", "REST webhooks", "WooCommerce", "Referral Rock", "Easypromos"],
    metrics: [
      { value: "6", label: "intake sources connected" },
      { value: "1", label: "patient object for all of them" },
      { value: "BAA", label: "signed before any health data flowed" }
    ],
    problem: "Inquiries came in from a store, partner websites and a landing page, and each one went to a different inbox. Some were never logged at all.",
    approach: [
      "Listed every place a patient could reach out and where that message ended up.",
      "Picked the right connector per source: direct form post, email-to-record, or store webhook.",
      "Made sure a Business Associate Agreement was signed before any health information moved.",
      "Matched incoming records against existing ones to avoid duplicates."
    ],
    build: [
      { type: "Site", name: "Branded intake forms hosted on Salesforce" },
      { type: "Email", name: "Email-to-record for forms that can only send email" },
      { type: "Webhook", name: "Store order to patient record" },
      { type: "Webhook", name: "Referral program and contest sign-ups to tagged leads" },
      { type: "Apex", name: "Duplicate matching on email and phone" }
    ],
    outcome: [
      "Inquiries from every connected source land in one place.",
      "Each record shows which site it came from.",
      "Referrals and contest entries arrive tagged, so campaigns can be measured.",
      "Texting consent from the form carries over, so people who said no aren't texted."
    ],
    lesson: "An integration is only live when the data actually arrives. I test with a real submission end to end, not just the form."
  },
  {
    id: "sms-guardrails",
    repo: true,
    title: "SMS guardrails",
    kicker: "Messaging, compliance",
    summary: "Rules that stop patient texts from going out at 6 AM, plus the debugging that found why a whole line of texts was failing.",
    categories: ["automation", "integrations"],
    released: "2026-10-28",
    status: "Live",
    role: "Developer — diagnosis, fix, monitoring",
    timeline: "Oct 2026",
    org: "Mino, telehealth clinic (production org)",
    stack: ["Apex", "Phone/SMS API", "Scheduled jobs", "Custom settings"],
    metrics: [
      { value: "9–7", label: "ET sending window enforced" },
      { value: "1 day", label: "to find the root cause of failed texts" },
      { value: "0", label: "early-morning texts since" }
    ],
    problem: "Shipping and invoice texts were going out between 6 and 8 AM, and on one day texts from the main line simply stopped sending with no clear error.",
    approach: [
      "Traced when each automated text fired and found jobs that ignored the patient's local time.",
      "Added a quiet-hours check that holds messages and releases them at 9 AM ET.",
      "For the failed texts, checked the provider's logs, then billing, and found the SMS credit purchase had failed on an expired card.",
      "Wrote the steps down so the next person checks billing first."
    ],
    build: [
      { type: "Apex", name: "Quiet-hours hold queue" },
      { type: "Job", name: "Release job for held messages" },
      { type: "Setting", name: "Configurable sending window" },
      { type: "Runbook", name: "Troubleshooting steps for failed texts" }
    ],
    outcome: [
      "Automatic shipping and invoice texts wait for the 9 AM to 7 PM ET window.",
      "The failed-text issue was fixed in a day once billing was identified.",
      "Switching the sending number is a config change, not a code change."
    ],
    lesson: "Not every outage is a code problem. Checking the account and billing early can save hours of debugging."
  },
  {
    id: "qr-tracking",
    repo: true,
    title: "QR code library",
    kicker: "Tracking, Experience Cloud",
    summary: "A Salesforce tab for creating QR codes that count every scan, so the team can see which flyer, event or partner is bringing people in.",
    categories: ["salesforce", "portals"],
    released: "2026-10-29",
    status: "Live",
    role: "Developer — design and build",
    timeline: "Oct 2026",
    org: "Mino, telehealth clinic (production org)",
    stack: ["Custom objects", "Visualforce", "Guest user sharing", "Lightning tabs"],
    metrics: [
      { value: "1", label: "tab for every QR code" },
      { value: "Every", label: "scan counted" },
      { value: "11", label: "codes in use" }
    ],
    problem: "Printed QR codes pointed straight at websites, so nobody knew which flyer or event worked.",
    approach: [
      "Made each QR code point to a short redirect page that logs the scan, then sends the person on.",
      "Gave the team a tab to create codes, set their destination and see scan counts.",
      "Added a sharing rule so the public redirect page can record scans safely."
    ],
    build: [
      { type: "Object", name: "QR Code record with destination and scan count" },
      { type: "Page", name: "Public redirect page that counts and forwards" },
      { type: "Tab", name: "QR Codes tab for creating and tracking codes" }
    ],
    outcome: [
      "Every printed code is now measurable.",
      "Destinations can change without reprinting anything."
    ],
    code: { lang: "Apex", title: "The redirect that counts every scan", src: "// Logs the scan, then returns where to send the person.\npublic static String track(String code, String userAgent) {\n    if (String.isBlank(code)) return FALLBACK_URL;\n    List<QR_Code__c> codes = [\n        SELECT Id, Destination_URL__c, Active__c\n        FROM QR_Code__c WHERE Code__c = :code.trim() LIMIT 1\n    ];\n    if (codes.isEmpty() || !codes[0].Active__c) return FALLBACK_URL;\n    try {\n        insert new QR_Code_Scan__c(\n            QR_Code__c = codes[0].Id,\n            Scanned_At__c = System.now(),\n            Is_Bot__c = isBot(userAgent)   // link previews aren't counted\n        );\n    } catch (Exception e) {\n        // logging never blocks the redirect\n    }\n    return codes[0].Destination_URL__c;\n}" },
    lesson: "A redirect you control is worth more than a direct link. It gives you data and lets you fix mistakes after printing."
  },
  {
    id: "concierge-queue",
    repo: true,
    title: "Concierge task queue and alerts",
    kicker: "Apex triggers, scheduled jobs, email",
    summary: "A task list that closes finished work on its own, plus email alerts that tell the care team when a new patient comes in.",
    categories: ["automation", "salesforce"],
    released: "2026-11-09",
    status: "Live",
    role: "Developer — rules, build, rollout",
    timeline: "Nov 2026",
    org: "Mino, telehealth clinic (production org)",
    stack: ["Apex triggers", "Scheduled Apex", "Email services", "Activity logging"],
    metrics: [
      { value: "100+", label: "stale tasks closed on the first run" },
      { value: "15 min", label: "alert check interval" },
      { value: "1", label: "DND switch every sender respects" }
    ],
    problem: "The concierge task list filled up with reminders for appointments that had already happened and missed calls that had already been returned, so real work got lost in the noise. New patients also waited until someone happened to open Salesforce.",
    approach: [
      "Agreed with the team on when each kind of task is truly done: the appointment has passed, the patient moved on, or the call was returned.",
      "Built triggers and an hourly sweep that close those tasks and leave a note saying why.",
      "Added email alerts for new patients, logged on each patient record so the history stays in one place.",
      "Added a Do Not Disturb field that every automatic text and email checks before sending."
    ],
    build: [
      { type: "Apex", name: "Task auto-close triggers and hourly sweep" },
      { type: "Apex", name: "New-patient email alerts, logged as activities" },
      { type: "Field", name: "Do Not Disturb, checked by every sender" },
      { type: "Fix", name: "Flag timestamps so alerts show the real waiting time" }
    ],
    outcome: [
      "The task list shows only work that is still owed.",
      "The team hears about new patients within minutes.",
      "Patients who ask not to be contacted are skipped automatically."
    ],
    lesson: "If a timer falls back to \"last modified\", every edit resets it. Stamp the moment that matters in its own field."
  },
  {
    id: "order-error-report",
    title: "Daily failed-order report",
    kicker: "Zapier, Google Sheets",
    summary: "An automated report that collects every failed fulfillment order each weekday and puts it in front of the person who can fix it.",
    categories: ["automation", "integrations"],
    released: "2026-10-20",
    status: "Replaced",
    role: "Builder — workflow and mapping",
    timeline: "Oct 2026",
    org: "Mino, telehealth clinic + fulfillment partner",
    stack: ["Zapier", "Google Sheets", "Gmail", "Scheduled tasks"],
    metrics: [
      { value: "1:45 PM", label: "daily report, weekdays" },
      { value: "Mon", label: "covers Sat through Mon" },
      { value: "0", label: "orders lost in an inbox" }
    ],
    problem: "Orders sent to the fulfillment partner sometimes failed with a vague error, and failures were buried in email.",
    approach: [
      "Found the most common cause: product names in Zapier didn't exactly match the partner's item list.",
      "Built a SKU-to-item mapping table so names always match.",
      "Set up a weekday report that gathers failures into a private sheet and sends a notice."
    ],
    build: [
      { type: "Zap", name: "Order sender with SKU-to-item mapping" },
      { type: "Task", name: "Weekday failed-order collector" },
      { type: "Sheet", name: "Private daily report with notification" }
    ],
    outcome: [
      "Failed orders are caught the same day.",
      "The mapping table prevented the most common error.",
      "Replaced in November 2026, when the clinic changed fulfillment partners: order errors now open a Salesforce task with the reason."
    ],
    lesson: "When an error says \"please choose an item\", the problem is usually the data, not the automation."
  }
];

window.SERVICES = [
  {
    id: "finance", title: "Finance & accounting operations",
    blurb: "Bookkeeping, AP/AR, reconciliations, month-end close and reporting in QuickBooks, Xero, Zoho Books or your ERP, kept clean, current and audit-ready.",
    deliverables: ["Bookkeeping and journal entries", "Invoice intake, GL coding and vendor payments", "Bank, credit card and payment-gateway reconciliation", "Month-end close support", "Budget-versus-actual and cash flow reporting", "Power BI and Excel dashboards", "Finance workflow automation"],
    timeline: "Monthly retainer", cases: []
  },
  {
    id: "build", title: "Salesforce development",
    blurb: "Custom objects, flows, Apex and Lightning components that fit how your team works.",
    deliverables: ["Data model and page layouts", "Record-triggered and scheduled flows", "Apex classes with tests", "Experience Cloud portals", "Sandbox to production deployment"],
    timeline: "2–6 weeks", cases: ["phone-panel", "invoice-automation", "partner-portals"]
  },
  {
    id: "ghl", title: "GoHighLevel systems",
    blurb: "Sub-accounts built end to end and tied to real customer journeys, with compliant messaging from day one.",
    deliverables: ["Pipelines, stages and custom fields", "Websites, funnels and forms", "Calendars and booking", "Email and SMS workflows", "Voice and conversation AI", "A2P 10DLC and Trust Center"],
    timeline: "1–4 weeks", cases: []
  },
  {
    id: "web", title: "Website design & development",
    blurb: "Custom websites, funnels and landing pages, designed for the brand and wired into your CRM.",
    deliverables: ["Design direction and layout", "Responsive build", "Forms connected to your CRM", "Online payments, memberships and subscriptions", "Taking over and finishing an existing build", "Custom domain and SSL", "Speed and SEO basics"],
    timeline: "1–4 weeks per site", cases: ["belkin-membership", "partner-portals", "intake-forms"]
  },
  {
    id: "integrations", title: "API integrations",
    blurb: "Connect your CRM to your EHR, accounting, store, phone system or anything else with an API.",
    deliverables: ["API mapping document", "Secure auth (Named Credentials, private apps)", "Webhooks and scheduled sync", "Zapier and Make with code steps", "Phone, SMS and AI assistant integrations", "Error logging and alerts", "Runbook for your team"],
    timeline: "1–8 weeks", cases: ["ai-concierge", "fulfillment-switch", "ehr-sync"]
  },
  {
    id: "support", title: "Ongoing admin & support",
    blurb: "A dependable person for fixes, small changes, user questions and safe releases.",
    deliverables: ["Monthly hours block", "Fix and change requests", "Release checks before every deploy", "User training sessions"],
    timeline: "Monthly retainer", cases: []
  }
];

window.SKILLS = [
  { group: "Salesforce", items: [
    { name: "Apex", cases: ["ai-concierge", "phone-panel", "invoice-automation", "ehr-sync", "lead-automation", "sms-guardrails", "partner-portals"] },
    { name: "Flows", cases: ["lead-automation"] },
    { name: "Triggers & scheduled jobs", cases: ["invoice-automation", "fulfillment-switch", "concierge-queue", "lead-automation"] },
    { name: "Lightning Web Components", cases: ["partner-portals", "partner-invoicing"] },
    { name: "Experience Cloud", cases: ["partner-portals", "partner-invoicing", "qr-tracking"] },
    { name: "Visualforce", cases: ["qr-tracking", "intake-forms"] },
    { name: "Sharing & guest access", cases: ["partner-portals", "qr-tracking"] },
    { name: "Reports & dashboards", cases: ["lead-automation", "partner-invoicing"] },
    { name: "Bulk email & opt-outs", cases: ["patient-email"] }
  ]},
  { group: "GoHighLevel", items: [
    { name: "Sub-account builds", cases: [] },
    { name: "Pipelines & calendars", cases: [] },
    { name: "Workflows & automations", cases: [] },
    { name: "Voice & conversation AI", cases: [] },
    { name: "Courses, memberships & payments", cases: [] },
    { name: "A2P 10DLC & Trust Center", cases: [] }
  ]},
  { group: "API integrations", items: [
    { name: "REST APIs", cases: ["ehr-sync", "fulfillment-switch", "belkin-membership", "ai-concierge"] },
    { name: "AI agents (Intercom Fin)", cases: ["ai-concierge"] },
    { name: "Webhooks", cases: ["intake-forms", "phone-panel"] },
    { name: "Named Credentials", cases: ["ehr-sync"] },
    { name: "Zapier & Make (with code steps)", cases: ["order-error-report"] },
    { name: "Twilio voice & SMS APIs", cases: ["phone-panel", "sms-guardrails"] },
    { name: "NetSuite, Zoho & payment providers", cases: [] }
  ]},
  { group: "Web development", items: [
    { name: "HTML, CSS & JavaScript", cases: ["partner-portals"] },
    { name: "Responsive layout", cases: ["partner-portals"] },
    { name: "WordPress & PHP", cases: ["belkin-membership"] },
    { name: "WooCommerce, payments & subscriptions", cases: ["belkin-membership"] },
    { name: "Site builders", cases: [] },
    { name: "Custom domains & DNS", cases: ["partner-portals"] }
  ]},
  { group: "Finance & accounting", items: [
    { name: "QuickBooks Online, Xero & Zoho Books", cases: [] },
    { name: "SAP S/4HANA, NetSuite & Sage Intacct", cases: [] },
    { name: "AP, reconciliation & month-end close", cases: [] },
    { name: "Purchase-to-pay & procurement (SAP Ariba, BILL)", cases: [] },
    { name: "FP&A: budgets, forecasts & variance analysis", cases: [] },
    { name: "Revenue & payment reconciliation (Stripe, PayPal, Shopify)", cases: [] },
    { name: "BlackLine, Ramp, AppFolio, Dext & Hubdoc", cases: [] },
    { name: "Advanced Excel, Power Query & VBA", cases: [] },
    { name: "Power BI dashboards", cases: [] }
  ]}
];
