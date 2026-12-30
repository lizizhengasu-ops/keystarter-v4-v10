// "What's included / This key won't…" contrast section (UHC-assets batch,
// 2026-12-30). One hand-written entry per SKU — no template reuse: every
// bullet is specific to that listing's edition, channel and limits.
// Facts follow products.ts + the de-AI copy files. Note on IoT tiers:
// Entry/Value/High-End are processor bands for the same LTSC release
// (deai-copy-iot.ts), not feature tiers, so the bullets below say so
// instead of inventing feature differences. No prices in copy.
export interface ProductIncludes {
  includes: string[];
  wont: string[];
}

export const PRODUCT_INCLUDES: Record<string, ProductIncludes> = {
  "windows-11-pro-official": {
    includes: [
      "Windows 11 Pro activated on one PC, with BitLocker, inbound Remote Desktop, Hyper-V and Group Policy in the install",
      "The Microsoft order screenshot in your delivery email, filed next to the key for whoever audits this machine later",
      "Reinstalls on the same motherboard, as often as the hardware lasts — drive swaps do not disturb it",
      "An in-place upgrade path if the PC currently runs Home: files and programs stay where they are",
    ],
    wont: [
      "Move to a replacement PC. OEM binding keeps it on the first board, unlike a retail licence you could carry over",
      "Activate an Enterprise or Education image — a Pro key entered there is refused, correctly",
      "Cover a second computer in the same office, even one that is switched off most of the week",
      "Turn into volume licensing: no KMS host, no MAK pool, no central activation console comes with it",
    ],
  },
  "windows-10-pro-official": {
    includes: [
      "Windows 10 Pro on one motherboard-bound PC, domain join and BitLocker included, for a machine that must stay on 10",
      "Direct-order paperwork: the Microsoft order screenshot arrives with the key for regulated or audited environments",
      "Compatibility with the legacy driver, dongle or instrument software that keeps this box off Windows 11",
      "A documented licence record you can attach to the asset file before the machine is retired",
    ],
    wont: [
      "Restart security updates. Support ended 14 October 2025; ESU enrolment is separate and not in this listing",
      "Follow you to the next PC — board-bound OEM, so a replacement machine starts with a fresh licence question",
      "Make an internet-facing daily driver safe again. Activation is not patching, and the calendar does not care",
      "Upgrade itself to Windows 11 later on the same key; that move is a separate licensing decision",
    ],
  },
  "windows-11-home-official": {
    includes: [
      "Windows 11 Home for one household PC — browsing, documents, streaming and the same gaming stack as Pro",
      "The order screenshot in the delivery email, useful when the purchase goes through expenses or a family budget review",
      "Current Windows Update servicing on the normal consumer channel, feature updates included",
      "Device encryption where the manufacturer enabled it, without you administering anything",
    ],
    wont: [
      "Host Remote Desktop sessions or join a work domain; Home simply does not carry those tools",
      "Survive a motherboard swap. New board, new key — the OEM trade stated before you pay, not after",
      "Downgrade a PC that already runs Pro; the key is refused until Home itself is installed",
      "Give you BitLocker recovery management — that control panel belongs to the Pro edition",
    ],
  },
  "windows-10-home-official": {
    includes: [
      "A properly licensed Windows 10 Home on one older PC that Windows 11 hardware checks would reject",
      "Direct-order documentation with the key, for a refurbished machine being handed over or a budget file",
      "The familiar interface and old peripheral drivers that are usually the real reason for staying on 10",
      "Activation on the same motherboard through reinstalls for whatever life the laptop has left",
    ],
    wont: [
      "Bring back updates: support ended 14 October 2025, and consumer ESU to 12 October 2027 is a separate enrolment",
      "Transfer to a newer laptop when this one is replaced — OEM binding ends at this board",
      "Activate a Pro or Enterprise install that happens to be on the disk; edition must match edition",
      "Make daily banking on an unpatched machine a good idea. The key legalises the install, nothing more",
    ],
  },
  "windows-11-pro": {
    includes: [
      "Windows 11 Pro on the PC you built, activated against its motherboard, email delivery after payment",
      "The administration layer: BitLocker drive encryption, Remote Desktop hosting, Hyper-V, Sandbox, Group Policy",
      "Freedom to swap drives and graphics cards without activation drama — the board is the part that matters",
      "A clean-install or Home-upgrade route using Microsoft's own media, edition matching the key",
    ],
    wont: [
      "Come with order paperwork. No Microsoft order screenshot in this tier; that is the direct-order listing's job",
      "Travel to your next build. Board upgrades as a hobby and OEM keys are a combination that eats its own saving",
      "License the Windows virtual machines you run under Hyper-V — each guest install needs its own licence",
      "Behave like a retail key at resale time; selling the PC does not free the licence for its replacement",
    ],
  },
  "windows-10-pro": {
    includes: [
      "Windows 10 Pro activated on one control machine, legacy-app box or PC that Windows 11 refuses",
      "Domain join, Group Policy and BitLocker working as they always did on that hardware",
      "A legal install for the machine's remaining service, paired with your ESU enrolment or migration date",
      "Email delivery of a single-PC OEM key, bound to the board it first activates on",
    ],
    wont: [
      "Patch anything. Activation and servicing are separate; updates ended 14 October 2025 outside ESU",
      "Fix edition drift — a years-old Enterprise image will reject this Pro key every single time",
      "Include audit paperwork; provenance documents belong to the direct-order tier, not this listing",
      "Activate happily on a permanently offline machine. It needs one online conversation with Microsoft's servers",
    ],
  },
  "windows-11-home": {
    includes: [
      "Windows 11 Home on one gaming rig, study laptop or household desktop that keeps its current board",
      "The same Start menu, graphics stack and update channel Pro users get, minus tools households never open",
      "An upgrade door left open: enter a Pro key later and the edition rises in place, files intact",
      "Email delivery, typically within ten minutes of confirmed payment, for exactly one computer",
    ],
    wont: [
      "Let you remote into this PC from work, encrypt under your own BitLocker policy, or join a company domain",
      "Cover the second laptop in the house, however rarely it leaves its drawer",
      "Survive the motherboard upgrade already sitting in your cart — activate after the swap, on the new board",
      "Downgrade an existing Pro install that Windows reinstalled from an old digital licence",
    ],
  },
  "windows-10-home": {
    includes: [
      "A legal Windows 10 Home for a spare, hand-me-down or workshop PC with a small, known job",
      "Old drivers and peripherals behaving the way they did before Windows 11 entered the conversation",
      "Reinstall rights on the same motherboard for as long as that hardware holds together",
      "One OEM key by email for one machine — a tidy end to an unactivated install's nagging",
    ],
    wont: [
      "Restore security updates. Servicing ended 14 October 2025; ESU is Microsoft's separate enrolment, not bundled",
      "Follow the family to a newer laptop; the licence lives and dies with this board",
      "Activate a machine with no internet at all — activation still has to reach Microsoft once",
      "Turn a main banking-and-shopping computer back into a safe one. Role matters more than activation here",
    ],
  },
  "office-2019-pro-plus": {
    includes: [
      "Seven desktop apps on one Windows PC: Word, Excel, PowerPoint, Outlook, OneNote, Publisher and Access",
      "A perpetual licence redeemed into your Microsoft account — reinstalls sign back into that same account",
      "Access for the stubborn database and Publisher for the leaflet, the two apps cheaper editions drop",
      "Local documents that keep opening and editing exactly as they did before support ended",
    ],
    wont: [
      "Receive security patches. Microsoft support for Office 2019 ended 14 October 2025, attachments included in the risk",
      "Run on a Mac or tablet, or stretch across a second laptop — one Windows PC is the whole deal",
      "Give Excel XLOOKUP, dynamic arrays or LET; newer workbook formulas can land here as errors",
      "Co-author shared documents like the subscription version, however the file was shared with you",
    ],
  },
  "office-2021-pro-plus": {
    includes: [
      "Office 2021 Professional Plus on one PC: Word, Excel, PowerPoint, Outlook, OneNote, Publisher, Access",
      "XLOOKUP, dynamic arrays and LET in Excel — the practical dividing line from the 2019 release",
      "A pay-once perpetual licence tied to your Microsoft account, no renewal date circled anywhere",
      "Runs on Windows 11, Windows 10 or Server 2019 and newer, English edition as listed",
    ],
    wont: [
      "Stay patched forever: support ran to 13 October 2026, after which the apps run but fixes stop",
      "Bundle cloud storage or multi-device rights; several editors in one file daily points to a subscription",
      "Cover two or three PCs by stretching — activation errors are how that experiment ends",
      "Change interface language after redemption just because the team prefers another one; ask before ordering",
    ],
  },
  "bundle-win11-office-2021": {
    includes: [
      "A pair of keys, not one: an OEM licence that activates Windows 11 Pro, plus Office 2021 Pro Plus for documents",
      "One delivery email, one checkout, and a fresh build that ends the day activated and document-ready",
      "Pro's BitLocker and Remote Desktop on the Windows side; Publisher and Access on the Office side",
      "Independent activation rules you can plan around: motherboard binding for Windows, account redemption for Office",
    ],
    wont: [
      "Split across two desks — both halves are meant to land on the same computer, so plan on one machine",
      "Save the Windows half through a board swap — the OEM key stays with the original motherboard",
      "Pass Windows 11 hardware checks for you; no TPM 2.0 or unsupported CPU stops both halves at the gate",
      "Keep Office patched past 13 October 2026, even though Windows 11 beside it keeps updating",
    ],
  },
  "windows-11-pro-5pc": {
    includes: [
      "Five individual Windows 11 Pro OEM keys, one per PC, for a refresh round done in a single weekend",
      "BitLocker, Remote Desktop host, Hyper-V and Group Policy on every one of the five machines",
      "An in-place edition upgrade for any of the five currently running Home, files kept",
      "One order and one key list to label against five asset records, instead of five separate purchases",
    ],
    wont: [
      "Act as one key with five activations, or as a volume agreement with KMS/MAK central activation",
      "Move between boards when machines are parted out, resold or rebuilt — five boards, five bindings",
      "Provide a management console, dashboard or any way to pull a licence back from a departing PC",
      "License virtual machines or cloud instances; these keys are for physical PCs only",
    ],
  },
  "office-2021-3pc": {
    includes: [
      "Three separate Office 2021 Professional Plus keys — each PC redeems its own, keeps its own record",
      "The full seven-app list on all three seats, Access and Publisher included every time",
      "Independent seats: rebuilding or retiring one machine leaves the other two activated and working",
      "Perpetual licences with no subscription renewal trailing any of the three desks",
    ],
    wont: [
      "Stretch to a fourth PC that joins later; three is the ceiling, and the pack does not bend",
      "Cover Macs in the fleet — Windows PCs only, and Access/Publisher never existed on the Mac side",
      "Give central control: no pushing updates, revoking a leaver, or managing storage from one console",
      "Stay within support after 13 October 2026 on any seat; the cutoff applies to all three equally",
    ],
  },
  "win-11-iot-2024-entry": {
    includes: [
      "Windows 11 IoT Enterprise LTSC 2024 for one fixed-purpose device on an Atom or select Celeron class chip",
      "The full LTSC lockdown toolkit — Assigned Access, Unified Write Filter — same as every tier of this release",
      "Security servicing Microsoft lists to 10 October 2034, with the feature set frozen where you tested it",
      "A licence sticker for the unit, to file against its serial number in your asset register",
    ],
    wont: [
      "License a Core i3/i5/i7 machine. The tier follows the processor, and stronger silicon needs Value or High-End",
      "Turn a desk PC for email and browsing into a compliant device; general-purpose use belongs on Windows 11 Pro",
      "Bring annual feature updates or the consumer apps LTSC builds leave out — check your app list first",
      "Activate a consumer Windows 11 Pro image; the install media must match the IoT LTSC edition",
    ],
  },
  "win-11-iot-2024-value": {
    includes: [
      "LTSC 2024 licensing for one till or point-of-sale terminal on Core i3/i5 or Ryzen 3/5 class hardware",
      "The same frozen LTSC 2024 system the other tiers run — Value names the processor band, not fewer features",
      "Write filtering and kiosk lockdown for a checkout lane that does one job all day",
      "Security updates to 10 October 2034, so the tested till image stays the running till image",
    ],
    wont: [
      "Cover an i7/i9/Xeon build that someone specced generously; that chip sits in the High-End band",
      "Serve as a back-office PC licence. A person at a keyboard doing general work needs Pro, not IoT",
      "Upgrade a terminal already running Windows 11 Pro in place — plan a rebuild on the IoT image",
      "Include the installation media or a signage/POS application; the licence is the operating system only",
    ],
  },
  "win-11-iot-2024-high-end": {
    includes: [
      "LTSC 2024 on Core i7, i9, Xeon or AMD counterpart hardware — machine-vision and inspection class kit",
      "Driver and feature stability for equipment that does not forgive a surprise reboot or rearranged stack",
      "Enterprise lockdown controls in the same LTSC build, licensed for the strongest processor band",
      "Servicing to 10 October 2034, matching a decade-long posting for regulated or industrial devices",
    ],
    wont: [
      "Be the economical choice for a Celeron signage player; Entry licenses that chip without losing features",
      "Add features the lower tiers lack — tiers are processor bands, so this buys correct licensing, not extras",
      "License a general-purpose workstation, however powerful; fixed-purpose device function is the condition",
      "Activate media from another LTSC year or a Pro download. Edition and release both have to match",
    ],
  },
  "win-11-iot-ml-entry": {
    includes: [
      "MultiLanguage LTSC 2024 for one Atom/Celeron class kiosk that must present several display languages",
      "One deployment image for transit hubs, hospital lobbies and other screens that speak to everyone",
      "The standard LTSC lockdown set — Assigned Access, write filter — in the Entry processor band",
      "Security servicing to 10 October 2034 with a sticker licence tied to that specific unit",
    ],
    wont: [
      "License stronger processors hiding in a nicer enclosure; check the exact CPU model before ordering a fleet",
      "Make a general information-desk PC compliant — staff browsing and email is Pro territory",
      "Translate your own kiosk application; language packs cover Windows, not the software you ship on it",
      "Work with single-language media assumptions — build the image as MultiLanguage from the start",
    ],
  },
  "win-11-iot-ml-value": {
    includes: [
      "MultiLanguage LTSC 2024 for Core i3/i5 or Ryzen 3/5 terminals serving stores in more than one language region",
      "One till image across borders instead of a forked build per country",
      "Full LTSC 2024 features at the Value processor band, lockdown tools included",
      "Updates to 10 October 2034, sticker licence per device for the estate register",
    ],
    wont: [
      "Cover i7-class self-checkout hardware some chains standardised on — that is the High-End band",
      "Turn a manager's office PC into an IoT device by relabelling it; function decides, not the sticker",
      "Include POS software, payment certification or peripherals; this licenses Windows and nothing above it",
      "Activate an English-only consumer image and add languages later as an afterthought",
    ],
  },
  "win-11-iot-ml-high-end": {
    includes: [
      "The full MultiLanguage LTSC 2024 stack for i7/i9/Xeon class export equipment with one global image",
      "Every display language route plus the LTSC lockdown controls, in the highest processor band",
      "A frozen, testable system for industrial or medical devices shipping into several language regions",
      "Security servicing to 10 October 2034, with a per-device sticker for production records",
    ],
    wont: [
      "Be necessary for a single-language domestic deployment — the plain High-End listing licenses that device",
      "Add capability over other tiers beyond correct processor-band and language licensing",
      "License a powerful engineering workstation; fixed-purpose function remains the IoT condition",
      "Replace your product's own localisation, regulatory approvals or language testing",
    ],
  },
  "win-10-iot-2021-entry": {
    includes: [
      "Windows 10 IoT Enterprise LTSC 2021 for one entry-processor terminal that must stay on the 2021 base",
      "IoT servicing Microsoft lists to 13 January 2032 — long after consumer Windows 10 support ended",
      "Lockdown features for a modest-hardware device running old drivers that still earn their keep",
      "A sticker licence matched to the unit, for fleets standardised on LTSC 2021 hardware",
    ],
    wont: [
      "License Core-class processors; Entry is the Atom/select-Celeron band and the tier follows the chip",
      "Run Windows 11-only applications or drivers — this is the 2021 system, frozen on purpose",
      "Serve as a general desk-PC licence for staff email and browsing, however old the terminal looks",
      "Activate LTSC 2019 or 2024 media; the key belongs to the 2021 release specifically",
    ],
  },
  "win-10-iot-2021-value": {
    includes: [
      "LTSC 2021 for self-checkout and packing stations on Core i3/i5 or Ryzen 3/5 class machines",
      "Security servicing to 13 January 2032 on hardware too substantial for an entry chip",
      "The same LTSC 2021 feature set as other tiers — Value is the processor band being licensed",
      "Write filtering and shell lockdown for stations that face the public all day",
    ],
    wont: [
      "Cover i7/i9 controllers a production line may already own; those need the High-End band",
      "Bring Windows 11 features or a path to them — staying on 2021 is the point of this listing",
      "License the packing-station application, scanner drivers or payment stack above Windows",
      "Double as an office PC licence when the station is repurposed for general work",
    ],
  },
  "win-10-iot-2021-high-end": {
    includes: [
      "LTSC 2021 on high-performance processors — a Core i7 production-cell controller with a decade of service ahead",
      "Servicing to 13 January 2032 for equipment validated on the 2021 base and not moving",
      "Full LTSC lockdown controls, licensed in the top processor band for that controller",
      "A sticker licence to register against the cell's asset number and site file",
    ],
    wont: [
      "Be needed for i3/i5 hardware; Value licenses that band with the identical operating system",
      "Make a powerful general-purpose workstation compliant — dedicated function is still the rule",
      "Extend past January 2032 or convert into LTSC 2024 rights when the controller is refreshed",
      "Activate a Pro image or another LTSC year, however close the build numbers look",
    ],
  },
  "win-10-iot-2019-entry": {
    includes: [
      "LTSC 2019 licensing for one low-power device already validated on the 1809 build",
      "A like-for-like replacement licence for signage or terminals pinned to 2019 drivers",
      "Lockdown tools of that release, in the Entry processor band, sticker supplied",
      "Security servicing for the remaining runway Microsoft lists to 9 January 2029",
    ],
    wont: [
      "Found a new product line. With support ending January 2029, this is a replacement part, not a foundation",
      "License Core-class chips, or run applications that require a newer LTSC base",
      "Receive feature updates of any kind — 2019 LTSC was frozen long before its support clock ran down",
      "Stretch past 2029 because the device still works; after that date patching simply stops",
    ],
  },
  "win-10-iot-2019-value": {
    includes: [
      "LTSC 2019 for building-automation panels and operator controllers on Core i3/i5 or Ryzen 3/5 hardware",
      "Continuity for an existing panel estate that outlived the Windows release it shipped with",
      "The 2019 lockdown feature set at the Value processor band, one sticker per panel",
      "Security updates for the window remaining to 9 January 2029, migration planning assumed",
    ],
    wont: [
      "Suit a new site starting fresh, unless matching older sites outweighs the short runway and migration is scheduled",
      "Cover i7/i9 panels some integrators specced — High-End is that processor band",
      "Add write-filter or kiosk features by tier; those live in the release at every band",
      "Keep patching after January 2029 while the panel carries on regardless",
    ],
  },
  "win-10-iot-2019-high-end": {
    includes: [
      "LTSC 2019 on Core i7/i9/Xeon class instruments whose approvals cannot be revalidated on a newer OS",
      "Licensing continuity for equipment bound by drivers or customer contracts to the 1809 build",
      "The strictest lockdown this generation offers, in its highest processor band",
      "Servicing to 9 January 2029, with the sticker filed against the instrument's serial number",
    ],
    wont: [
      "Justify itself on new hardware — a fresh design belongs on LTSC 2021 or 2024 with years more runway",
      "Add features over Value or Entry; the premium is correct licensing for the processor, nothing else",
      "License a high-end general workstation that happens to sit in a lab",
      "Survive its support end as a patched system; plan migration, isolation or retirement before 2029",
    ],
  },
  "win-svr-iot-2025": {
    includes: [
      "Windows Server IoT 2025 Standard licensed for 16 cores on one dedicated server, sticker delivery",
      "The familiar Standard role set — Active Directory, file services, Hyper-V, containers — for a fixed-purpose box",
      "Two Windows Server virtual instances on the licensed host under Standard rights",
      "Security updates Microsoft lists to 14 November 2034, the longest runway of our Server listings",
    ],
    wont: [
      "Include any CALs. Every user or device connecting needs its own client access licence, bought separately",
      "Cover a 24-core server with one pack; every physical core must be licensed, however lightly loaded",
      "Behave like Datacenter for dense virtualisation — Standard's two-instance ceiling is real at audit time",
      "Activate a Datacenter install or a different Server year; edition and release both bind",
    ],
  },
  "win-svr-iot-2022": {
    includes: [
      "Server IoT 2022 Standard for 16 cores, matching appliance or gateway images certified on this release",
      "Secured-core protections and Azure Arc management from this Server generation",
      "Two virtual instances under Standard rights on the licensed host",
      "Security updates to 14 October 2031 — five-plus years of patches for a fleet that must stay uniform",
    ],
    wont: [
      "Include CALs for connecting users and devices; none ride along in this SKU",
      "Receive new features: mainstream support ended October 2026, so this is patches, not progress",
      "License more than 16 cores or a Datacenter image, whatever the hardware vendor shipped",
      "Be the right start for a deployment expected to run untouched past 2031 — that is the 2025 listing",
    ],
  },
  "win-svr-iot-2019": {
    includes: [
      "Server IoT 2019 Standard, 16 cores, for a legacy application certified on 2019 and nothing newer",
      "A like-for-like licence for a replacement node in a 2019 fleet with its migration date already set",
      "Standard roles and two virtual instances, sticker key filed with the asset record",
      "Security updates for the remaining window to 9 January 2029",
    ],
    wont: [
      "Include CALs, secured-core generation protections, or a driver base newer than its era",
      "Suit any new deployment, honestly — roughly two years of patches is borrowed trouble at a discount",
      "Activate Server 2022 or Datacenter media; order the year you actually run",
      "Keep an internet-facing role safe after January 2029 without segmentation and an exit date",
    ],
  },
  "sql-svr-2019-runtime": {
    includes: [
      "SQL Server 2019 Standard in Runtime form for one application certified against the 2019 engine",
      "Server/CAL licensing shape: this purchase is the server side, sticker key for the appliance record",
      "A matching licence for an existing installation whose upgrade or retirement is dated before 2030",
      "Security updates Microsoft lists to 8 January 2030 for that contained, countable-user database",
    ],
    wont: [
      "Run your own new systems. Runtime rights cover the supplied application, not your next development project",
      "Include CALs — every user or device reaching the database needs one, bought separately",
      "Offer Enterprise features or per-core licensing; Standard, Server/CAL is the only form here",
      "Activate a 2022 install, or receive feature fixes: mainstream support ended February 2025",
    ],
  },
  "sql-svr-2022-runtime": {
    includes: [
      "SQL Server 2022 Standard Runtime for the embedded or edge application that names it as a requirement",
      "The 2022 engine — ledger tables, intelligent query processing — inside that vendor solution",
      "Server/CAL model with no core-count maths, sticker licence filed against the appliance",
      "Extended support Microsoft lists to 11 January 2033, the longest runway of our runtime listings",
    ],
    wont: [
      "Act as a cut-price general-purpose SQL Server for databases of your own choosing",
      "Include CALs or the Windows host underneath; both are separate lines in the project budget",
      "Come in an Enterprise or per-core variant — Runtime here is Standard edition only",
      "License a second application that later wants the same database server for its own purposes",
    ],
  },
};
