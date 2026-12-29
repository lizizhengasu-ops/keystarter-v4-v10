// FAQ data
import { SITE } from "../site-config";

export interface FAQItem { q: string; a: string; }
export const GENERIC_FAQS: FAQItem[] = [
  {q:"How long does delivery take?", a:"Delivery is instant -- your license key is sent via email within minutes after payment confirmation, and in most cases within 10 minutes."},
  {q:"Is this a genuine license?", a:"Yes. All licenses sold on KeyStarter are 100% genuine. OEM keys are sourced from vetted Microsoft partners."},
  {q:"Will I receive a physical disc or USB?", a:"No physical media is included. You will receive a digital license key via email."},
  {q:"Can I use this on multiple computers?", a:"Each license is for one device only."},
  {q:"Do you offer refunds?", a:"We offer refunds within 14 days of purchase if your key was not delivered or is invalid and cannot be replaced. Contact " + SITE.supportEmail + " for activation issues."}
];
export const FAQ_BY_SERIES: Record<string, FAQItem[]> = {
  "win-consumer": [
    {q:"What is the difference between Home and Pro?", a:"Pro includes BitLocker encryption, Remote Desktop, Hyper-V virtualization, Windows Sandbox, and Group Policy management."},
    {q:"Can I upgrade from Home to Pro later?", a:"Yes. You can upgrade at any time via Settings > Activation > Change product key."},
    {q:"Does this include free updates?", a:"Yes. OEM licenses include all security and cumulative updates."},
    {q:"What if I already have Windows installed?", a:"You can simply enter the new product key in Settings > Update & Security > Activation."}
  ],
  "win-official": [
    {q:"What makes the Official version different?", a:"Official versions are sourced directly from Microsoft as retail purchases with order screenshots."},
    {q:"Can I transfer the Official license?", a:"Yes. Official retail licenses can be transferred to a new device."},
    {q:"Does the Official version include Microsoft support?", a:"Yes. Official retail copies include direct Microsoft support eligibility."}
  ],
  "office": [
    {q:"What is the difference between Office 2019 and 2021?", a:"Office 2021 adds improved co-authoring, dynamic arrays in Excel, dark mode, and better performance."},
    {q:"Is this a one-time purchase or a subscription?", a:"This is a one-time purchase (perpetual license) with lifetime activation. No recurring fees."},
    {q:"Can I install on Mac?", a:"No. These versions are for Windows PC only."},
    {q:"What apps are included?", a:"Professional Plus includes Word, Excel, PowerPoint, Outlook, OneNote, Publisher, and Access."}
  ],
  "iot": [
    {q:"What is LTSC?", a:"Long Term Servicing Channel provides 10 years of support with no feature updates -- ideal for medical devices, ATMs, and kiosks."},
    {q:"What is the difference between Entry, Value, and High End?", a:"Entry provides basic IoT lockdown features. Value adds BitLocker encryption. High End includes full Enterprise features."},
    {q:"Can I use this for commercial products?", a:"Yes. Windows IoT Enterprise licenses are designed for commercial embedded and IoT devices."},
    {q:"What is the MultiLanguage version?", a:"MultiLanguage variants support 30+ display languages in a single image for global deployment."}
  ],
  "server": [
    {q:"What is included in a 16-core license?", a:"A 16-core minimum license covers up to 2 physical processors. Additional cores require supplementary licenses."},
    {q:"What is the difference between 2019, 2022, and 2025?", a:"Each release offers improved security and cloud features. 2025 is the latest with AI-powered management."},
    {q:"Can I run this in a virtual machine?", a:"Yes. Windows Server IoT licenses allow running the OS in virtualized environments."}
  ],
  "sql": [
    {q:"What is the Runtime license?", a:"Runtime licenses are designed for IoT and embedded scenarios where SQL Server is bundled with an application."},
    {q:"What is the difference between SQL 2019 and 2022?", a:"SQL 2022 introduces Intelligent Query Processing improvements and Azure-connected features."}
  ]
};

// Site-wide FAQ (also rendered by /faq and emitted as FAQPage JSON-LD)
export const SITE_FAQS: FAQItem[] = [
  {q:"How do I activate my license?", a:"Your license key is emailed immediately after purchase. Follow the activation guide included in the email, or see the activation guides on our blog and support center."},
  {q:"Is this a genuine Microsoft product?", a:"Yes. KeyStarter is a Microsoft software supply chain partner. All licenses are genuine, verified and activated before delivery."},
  {q:"How long does delivery take?", a:"Delivery is instant. License keys are sent via email within minutes of payment confirmation, and in most cases within 10 minutes."},
  {q:"Can I get a refund?", a:"Keys that fail to activate through no fault of the buyer are replaced free of charge or refunded within 14 days of purchase."},
  {q:"Do you offer volume pricing?", a:"Yes. Volume discounts start at 5 keys and orders above 10 keys qualify for tiered pricing. Our B2B team delivers custom quotes within 24 hours."},
  {q:"Which countries do you support?", a:"We support customers worldwide with a multi-language site and multiple payment methods."},
  {q:"What payment methods do you accept?", a:"We accept PayPal, Stripe, and bank wire transfers for qualifying orders."}
];

// B2B / enterprise FAQ (also rendered by /b2b and emitted as FAQPage JSON-LD)
export const B2B_FAQS: FAQItem[] = [
  {q:"What is the minimum order for volume pricing?", a:"Volume discounts start at 5 keys of the same product and improve with quantity. Mixed-product orders above 10 keys also qualify — request a quote and you will get tiered pricing within one business day."},
  {q:"Do you provide invoices and purchase orders?", a:"Yes. Every order includes an official invoice, and we support PO-based purchasing for companies that require procurement workflows. Wire transfer is available for orders above 20 keys."},
  {q:"Which license types fit business deployment?", a:"For fixed-function and embedded devices, IoT licensing models (OEM vs volume) explain the compliance path; for team desktops, see our bulk Windows licenses for business and the OEM vs retail comparison to pick the right SKU per seat."},
  {q:"How does key delivery work for large orders?", a:"Keys are delivered by email in a formatted list within minutes of payment, and CSV export is available on request for automated provisioning tools."},
  {q:"Can these licenses be used for client and customer deployments?", a:"Yes, for the scenarios each license type supports: MSPs and IT teams use OEM and retail keys to provision machines they administer — new builds, refurbs and fixed-function devices — where an OEM key binds to the first machine it activates on. For estates where licenses must move between machines frequently, retail or volume paths fit better. Describe your fleet in the quote form and we recommend the right option per seat."},
  {q:"What compliance documentation comes with a B2B order?", a:"Every business order includes an official invoice and a key delivery record, plus documentation for your licensing records, and our team can help with documentation questions about your order."}
];

// Reseller programme FAQ (2026-12-29). No public discount/commission figures:
// trade pricing is confirmed after approval, per product line and volume.
export const RESELLER_FAQS: FAQItem[] = [
  {q:"How do I get reseller (trade) pricing?", a:"Apply with your company details, country, website or sales channel and expected monthly volume. Applications are reviewed individually, and approved resellers receive a wholesale price list for the product lines and volumes they applied for. We reply within one business day."},
  {q:"Is there a minimum order or monthly volume?", a:"There is no published minimum to apply. Volume pricing starts from 5 keys, and your expected monthly volume is part of how trade pricing is quoted — tell us your realistic volume and we price against it."},
  {q:"How fast are keys delivered to resellers?", a:"Keys are delivered by email, typically within 10 minutes for standard orders after payment is confirmed. Bulk orders can be supplied as a formatted key list with CSV export for automated provisioning."},
  {q:"Do reseller orders include an invoice?", a:"Yes. Every order includes an official invoice and a key delivery record for your licensing and accounting files. PO-based purchasing is supported, and wire transfer is available for larger orders."},
  {q:"What happens if a key fails to activate for my customer?", a:"Our standard policy applies: keys that fail to activate through no fault of the buyer are replaced free of charge or refunded within 14 days. Activation guides and our support team are available for escalation."},
  {q:"Can I set my own resale prices?", a:"Yes — approved resellers buy at trade pricing and sell at prices they set for their market. Licences must be resold in line with Microsoft's licence terms for each product, and you must present yourself accurately as an independent reseller, not as Microsoft or a Microsoft authorized distributor."}
];
