// Per-SKU record/lifecycle notes (de-AI batch 3, 2026-12-30). Each entry is
// written for that listing only: delivery form, binding rule, edition check
// and the support calendar that applies. No prices (interface price only),
// no transfer promises for OEM/device-bound licences.
export const DEAI_NOTES: Record<string, string[]> = {
  "windows-11-pro-official": [
    "Keep two things from this order: the key email and the order screenshot. Together they show what was supplied, for which edition, and when — the three questions an asset review asks first. A screenshot of the Activation screen after setup is worth adding. Thirty seconds now, no archaeology later.",
    "Windows 11 Pro itself is on Microsoft's annual feature-update cadence, so this PC will keep changing in small ways while the licence stays tied to its board. If that cadence is a problem for a validated workstation, that is an LTSC conversation, not a Pro one — ask before ordering rather than freezing updates by hand.",
    "One practical check before the key goes in: confirm TPM 2.0 and Secure Boot are enabled in firmware, since Windows 11 setup and later feature updates both care, and fixing firmware settings after activation is more annoying than before it.",
  ],
  "windows-10-pro-official": [
    "Put a date in the diary when you buy this. Support for Windows 10 ended on 14 October 2025, consumer ESU runs to 12 October 2027 if enrolled, and neither date moves because the order paperwork is tidy. The screenshot proves provenance. It does not buy patches.",
    "Machines that stay on Windows 10 usually stay for a driver, an instrument or a validated application, so write down which of those pins this PC before the key goes in. When that reason disappears, the migration decision is already documented and nobody has to reconstruct it from memory.",
    "If this machine talks to the internet, decide now whether ESU enrollment or network isolation carries it to retirement. Drifting unpatched because nobody owned the decision is how a compatibility bridge becomes the weakest box on the network.",
  ],
  "windows-11-home-official": [
    "Home is the edition most new laptops ship with, which is why the check matters: Settings, System, About shows what is installed today. A Home key on a Home install is boring, and boring is the goal. The order screenshot then sits in the same folder as the laptop receipt.",
    "What Home leaves out is mostly business tooling — BitLocker management, Remote Desktop hosting, domain join. If a future employer asks this PC to join their network, the upgrade path is a Pro key entered in place, not a reinstall, and your files stay where they are.",
    "Gaming and study machines accumulate accounts, launchers and saved work fast. A restore point and a file backup before any edition change cost minutes; recovering a profile after a rushed reinstall costs a weekend.",
  ],
  "windows-10-home-official": [
    "Read the calendar first. Windows 10 support ended 14 October 2025; consumer ESU, if you enroll, stretches security updates to 12 October 2027 and no further. This listing suits a machine with a known retirement date, a spare PC kept for one legacy program, or hardware that simply cannot run Windows 11.",
    "Keep the delivery email and screenshot together. Home PCs get handed down, sold or wiped, and the next person to sit at this keyboard will otherwise have no idea which edition the key belongs to or why activation behaves the way it does after a board change.",
    "Peripherals are the usual reason this PC survives: a scanner, printer or craft machine whose driver never reached Windows 11. Test that device after activation, while the 14-day window is still open and options exist.",
  ],
  "windows-11-pro": [
    "Email delivery means the inbox is your licence drawer. Save the message somewhere that survives a mailbox cleanup, and note the PC's asset tag or hostname next to it. One key, one board: when five identical machines arrive in one refresh, that note is the difference between records and guesswork.",
    "Pro earns its keep on machines that get managed — Group Policy, BitLocker recovery keys escrowed somewhere sensible, Remote Desktop for the person who fixes things at midnight. None of that needs this key to be anything other than OEM. It does need the edition on the PC to say Pro before you type.",
    "Remote Desktop hosting is the feature people discover they needed after buying Home. If anyone will ever fix this PC from another room or another city, Pro is the correct starting point rather than an upgrade bought in frustration.",
  ],
  "windows-10-pro": [
    "Compatibility is the whole case for this listing, so name the thing being kept compatible: the CNC controller, the lab instrument, the line-of-business app whose vendor vanished in 2019. Windows 10 support ended 14 October 2025, and ESU to 12 October 2027 is a bridge with a far end, not a destination.",
    "Domain-joined machines deserve one extra check — confirm with whoever runs the domain that a rebuilt or reactivated PC will be readmitted without a fight. The key activates Windows. It does not negotiate with your network policy, and discovering that on a Monday morning helps nobody.",
    "Write the retirement or migration date into the asset record alongside the key. A Windows 10 machine without a date attached tends to become permanent by inertia, long after its reason for existing has gone.",
  ],
  "windows-11-home": [
    "For a family PC, a study laptop or a gaming rig, Home covers the daily work and the key stays with the motherboard through reinstalls and drive swaps. New board, new key. That sentence is the entire OEM bargain, and it is cheaper precisely because of it.",
    "Check the installed edition before checkout, not after: Settings, System, About. If the PC already runs Pro, a Home key will not downgrade it gracefully, and if it runs Home in S mode, switching out of S mode comes first and costs nothing.",
    "S mode deserves a mention: some Home laptops ship locked to Store apps, and switching out is free and one-way. Do that before entering the key, so activation and the mode switch are not tangled together.",
  ],
  "windows-10-home": [
    "This is a dated bridge. Windows 10 support ended 14 October 2025, consumer ESU reaches 12 October 2027, and a Home PC on the open internet without either is running unpatched. Buy it for the machine that cannot move yet, with the replacement already budgeted.",
    "Old hardware is the usual reason, so check the basics before ordering: a failing drive or swollen battery will outrank any licence question. Activate on the board that will stay. Reinstalls on that same board are fine whenever the machine needs a clean start.",
    "Check the drive's health before investing in this machine. An old spinning disk at the edge of failure will make a freshly activated system feel broken, and the licence cannot fix hardware that is leaving.",
  ],
  "office-2019-pro-plus": [
    "Support ended 14 October 2025. Say it plainly because the software still opens, still edits, and still looks exactly like the Office people remember — it simply receives no further security fixes. That suits an offline machine or a fixed document workflow far better than a mailbox-facing daily driver.",
    "Redemption ties the key to a Microsoft account, so use an account whose password and recovery options you control today and expect to control in three years. The account page becomes your reinstall source. A throwaway address turns a routine PC replacement into a support ticket.",
    "Outlook on an unsupported Office deserves caution with attachments from strangers. If this seat reads external mail all day, that exposure belongs in the purchase decision, not in a later incident report.",
  ],
  "office-2021-pro-plus": [
    "Office 2021 support runs to 13 October 2026. After that, the applications keep working and the patches stop, which is the standard perpetual-licence trade: pay once, accept a servicing horizon. If your documents live in shared cloud folders with co-authoring, a subscription still fits better than this box.",
    "One PC per key, redeemed into a Microsoft account. Keep the account country consistent with where the key was bought, because a region clash can block redemption before installation even starts. Uninstall trial or subscription Office first, or the wrong product keeps opening your files.",
    "Publisher and Access are the quiet reasons Professional Plus gets chosen over smaller suites. Confirm the team actually opens .pub or .accdb files before paying for components nobody launches.",
  ],
  "bundle-win11-office-2021": [
    "Two licences, two binding rules. The Windows 11 Pro OEM key binds to the motherboard; the Office 2021 key redeems into a Microsoft account and installs on one PC. They activate separately, fail separately and get recorded separately, so file both delivery emails under the same asset tag.",
    "Order of work matters. Windows first, activated and updated, then Office redeemed and installed from the account page. Office 2021 support runs to 13 October 2026, while Windows 11 keeps its own cadence — the bundle does not synchronise their calendars.",
    "Activate Windows and let it finish its first update cycle before redeeming Office. Two half-finished setups at once produce error messages that blame each other, and untangling them wastes the evening the bundle was meant to save.",
  ],
  "windows-11-pro-5pc": [
    "Five keys, five boards, five records. Label each key with the hostname it activated before the machines scatter to desks, because a month later nobody remembers which key went into which identical black box. A shared spreadsheet with five rows beats a drawer of printed emails.",
    "A five-machine refresh is also the moment to standardise: same Windows 11 Pro build, same BitLocker policy, recovery keys escrowed centrally. The licences stay OEM and board-bound individually. Nothing about buying five at once converts them into a volume agreement.",
    "Image the five machines from one build if you can. Identical drivers, identical settings, five separate keys — support calls get shorter when every desk runs the same baseline and only the hostname differs.",
  ],
  "office-2021-3pc": [
    "Three keys means three redemptions. Decide whose Microsoft account each seat redeems into before anyone starts clicking — one office account for all three simplifies reinstalls, while per-person accounts follow staff who leave. Either works. Drifting between the two does not.",
    "Office 2021 support ends 13 October 2026 for every seat in the pack. If these three PCs are the start of a larger rollout, say so when ordering; the per-seat arithmetic and the support horizon both deserve a conversation before the fleet grows around them.",
    "Name the three PCs in the order notes or your own records before redemption starts. Seat two of three is where keys get crossed, and uncrossing account redemptions afterwards is slower than labelling them first.",
  ],
  "win-11-iot-2024-entry": [
    "Entry tier follows the processor, so the CPU model number is part of the order sent with the order or not. Atom and select Celeron parts sit in this band; a stronger chip in the same enclosure needs Value or High-End. When in doubt, send the full model string and we check the band before payment.",
    "LTSC 2024 servicing runs to 10 October 2034, which is longer than most signage hardware will stay on a wall. Plan the sticker's home now: photographed for the asset register, original kept with the player. A decade-long licence deserves better than a lost envelope.",
    "Test a cold boot with the network cable pulled. Signage that only recovers gracefully when everything else is healthy will eventually embarrass itself during the one outage everyone remembers.",
  ],
  "win-10-iot-2021-entry": [
    "This release is serviced until 13 January 2032, long past consumer Windows 10, and that gap is the reason entry-level terminals standardise on it. The application and its drivers were validated once. LTSC keeps the floor still underneath them while security fixes continue.",
    "Check the processor band before the purchase order goes out. Entry covers Atom-class and select Celeron hardware; the same terminal fitted with a Core chip in a later production run crosses into Value. Fleets have been caught by exactly that silent component change.",
    "Card readers and receipt printers are the peripherals that pin terminals to this baseline. Keep one spare of each validated model; the licence will outlast the reader, and its replacement must speak the same driver language.",
  ],
  "win-10-iot-2019-entry": [
    "Short runway, stated up front: LTSC 2019 support ends 9 January 2029. For a device retiring before then, or a like-for-like replacement in an existing 2019 fleet, the maths can still work. For a new deployment expected to run into the next decade, start at 2021 or 2024 instead.",
    "Entry tier is a processor band, not a feature cut. The lockdown tools, write filter and servicing behaviour match the higher tiers of the same release. What changes is which chips the licence covers, so the CPU model decides, not the importance of the screen.",
    "Photograph the working configuration — BIOS settings, driver versions, application build — before changing anything. On a baseline this old, the documentation you make today is the recovery plan you will actually have.",
  ],
  "win-11-iot-2024-high-end": [
    "High-End exists for performance hardware: Core i7-class and above, GPU-equipped players, machines whose workload would make a signage chip weep. The operating system is the same LTSC 2024 build as Entry. You are paying for the processor band the device sits in, and under-licensing that band is the expensive mistake.",
    "Servicing to 10 October 2034 outlasts most GPU driver support, so check the graphics vendor's LTSC 2024 driver commitment before committing a fleet. The licence will still be valid when the driver conversation gets difficult. Record the sticker against the device serial either way.",
    "Cooling is a licensing-adjacent problem on performance hardware: a GPU player in a sealed enclosure throttles, stutters and gets blamed on software. Ventilation first, then blame the image.",
  ],
  "win-11-iot-2024-value": [
    "Value is the middle band: standard industrial PCs and POS terminals on Core i3/i5-class processors, doing everyday work without drama. Confirm the exact CPU model, because Intel's naming spans bands and a suffix can move a chip across the line.",
    "LTSC 2024 freezes features and services security until 10 October 2034. That stability cuts both ways — the payment application you validate this year runs on the same baseline in five years, and any feature your vendor ships for newer Windows builds will not arrive here.",
    "Enable the write filter only after drivers, payment peripherals and updates have settled. Turning it on early makes every subsequent fix evaporate at reboot, which is the feature working exactly as designed, against you.",
  ],
  "win-10-iot-2021-high-end": [
    "A performance device pinned to Windows 10 by certification is exactly this listing's audience: GPU workloads, machine vision, anything where the application vendor validated LTSC 2021 and has not yet blessed 2024. Servicing runs to 13 January 2032, so the pin has years of cover.",
    "High-End follows the processor class, so document the CPU and GPU in the asset record next to the sticker photograph. When the hardware refresh eventually moves this workload to LTSC 2024, that record shows why the tier was chosen and what the replacement must match.",
    "Benchmark the workload on the frozen baseline and keep the numbers. When the vendor eventually certifies LTSC 2024, that baseline tells you whether the migration changed performance or merely changed the calendar.",
  ],
  "win-10-iot-2021-value": [
    "POS and standard industrial terminals are the natural home for Value-tier LTSC 2021: Core i3/i5-class hardware, one application, no appetite for feature updates rearranging a checkout lane overnight. Security servicing continues to 13 January 2032.",
    "Before a fleet order, freeze the bill of materials. A mid-production switch to a stronger processor, or a second display language requirement, changes the licence conversation. The sticker is device-bound, so each terminal's serial and key belong in the same row of the register.",
    "Spare terminals should be imaged, licensed and shelved ready, not imaged during an outage. A Value sticker on a cold spare is cheap insurance against a checkout lane standing dark on a Saturday.",
  ],
  "win-11-iot-ml-high-end": [
    "MultiLanguage is about the image, not the licence count: one LTSC 2024 build serving several display languages across regions, on High-End processor hardware. If each region images its own devices anyway, the standard High-End listing does the same job.",
    "Language packs and servicing still follow the LTSC 2024 calendar to 10 October 2034. Test your application's language switching on the frozen baseline before rollout, including the unglamorous parts — date formats, decimal separators, keyboard layouts at a public terminal.",
    "Right-to-left languages and complex scripts deserve a real test on the actual display, not a desktop preview. Font fallback problems hide until the first customer reads the screen.",
  ],
  "win-11-iot-ml-value": [
    "Choose MultiLanguage when one Value-tier image must greet users in several languages: transport hubs, multilingual retail, equipment shipped across borders. A single-language deployment gains nothing from this variant and should take the standard Value listing.",
    "The tier still follows the processor, and servicing still ends 10 October 2034. Keep the sticker record with the device serial and the image version, because a language-related support call two years from now will start with which build is actually installed.",
    "Keyboard layout at a public terminal is a security and usability choice at once. Lock it to the languages the deployment serves, and test password entry in each before the fleet ships.",
  ],
  "win-11-iot-ml-entry": [
    "Entry hardware, several languages: information screens and wayfinding players on Atom or select Celeron processors, deployed where one image has to speak to everyone who walks past. Confirm the CPU band first — MultiLanguage changes the image, not the tier rules.",
    "LTSC 2024 servicing to 10 October 2034 means the language set you validate now is the set you live with. Add every display language the deployment might plausibly need during imaging, while the bench, the media and the patience are all in the same room.",
    "Content scheduling across languages multiplies the ways a playlist can be wrong. Proof each language version on the physical screen, at reading distance, under the lighting where it will actually hang.",
  ],
  "win-10-iot-2019-high-end": [
    "Performance hardware on the oldest LTSC baseline we list, with support ending 9 January 2029. That combination makes sense for a certified workload retiring on schedule, and very little sense for anything being designed today. The date belongs in the purchase approval, not in a footnote.",
    "High-End tier covers the processor class; it does not extend the calendar. If the device must run past 2029, the honest options are LTSC 2021 or 2024 hardware planning, discussed before this sticker is ordered rather than after it is affixed.",
    "GPU driver availability is the quiet deadline inside the support deadline. Confirm the graphics vendor still ships a driver for this baseline before committing performance hardware to it.",
  ],
  "win-10-iot-2019-value": [
    "Value-tier terminals standardised on LTSC 2019 have until 9 January 2029 of security servicing. Like-for-like replacements inside an existing fleet are the sensible use. A new estate starting now should be priced against LTSC 2021, whose horizon reaches 13 January 2032.",
    "Record which terminals carry 2019 stickers and which have already moved on. Mixed fleets are normal during a migration; undocumented mixed fleets are how a 2019 device gets forgotten in a corner until its support end becomes an incident.",
    "During migration, run old and new baselines side by side on one lane or gate first. Mixed-fleet surprises are cheaper discovered on a single terminal than across an estate.",
  ],
  "win-svr-iot-2025": [
    "Sixteen cores is the licence unit here, so count the physical cores in the actual server before ordering, not the vCPUs a hypervisor advertises. A larger machine needs licensing beyond a single 16-core listing, and discovering that after the sticker arrives helps no one's deployment date.",
    "Security updates run to 14 November 2034, the longest horizon in this catalog's server range. CALs remain separate: every user or device reaching the server needs covering, and this listing includes none. Photograph the sticker, file it against the asset number, keep the original with the machine.",
    "Backups belong in the same conversation as the licence: a sixteen-core server with no tested restore is a sticker on a single point of failure. Test the restore before the deployment is declared finished.",
  ],
  "win-svr-iot-2022": [
    "Certification is the usual reason to choose 2022 over 2025: industrial software validated against this release, with a vendor roadmap that has not caught up. That is a respectable reason. Novelty is not required; matching the validated stack is.",
    "The 16-core count and the CAL question are separate checks, and both belong in the order notes. Count physical cores for the server licence, then count people or shared devices for client access. This pack covers the first number only.",
    "Record which application versions were certified against this release, with vendor names and dates. That list is the justification for choosing 2022, and it is also the migration checklist when certification moves.",
  ],
  "win-svr-iot-2019": [
    "Extended support ends 9 January 2029. For a fixed-purpose server retiring before then, or matching an existing 2019 estate, this can be the right sticker. For anything expected to serve into the 2030s, price the 2022 or 2025 release instead and save a migration.",
    "Sixteen cores, Standard edition, sticker delivery — and CALs are not in the pack. Write the support end date into the asset record when the sticker is filed, so the replacement budget conversation starts from a date rather than from a surprise.",
    "Isolate this server's network exposure as its support window narrows. A fixed-purpose box that only talks to the systems it serves ages far more gracefully than one browsing the open internet.",
  ],
  "sql-svr-2022-runtime": [
    "Runtime licensing is tied to the application it was supplied with. If developers will connect freely, build new workloads or treat this as a general database server, Runtime is the wrong licence regardless of price — that deployment needs full SQL Server licensing, and we will say so before taking the order.",
    "Under the Server/CAL model, the sticker covers the server side for the embedded application; users and devices reaching the database through that application still need CAL coverage. List them before ordering. The list is shorter to write now than during a licence review.",
    "Size the database growth before deployment, not after the first disk-full alert. Runtime licensing does not limit your data, but the appliance hardware certainly will, usually at month-end.",
  ],
  "sql-svr-2019-runtime": [
    "This exists for applications certified against the 2019 engine. Extended support for SQL Server 2019 runs to 8 January 2030, which bounds how long that certification can sensibly be ridden. New projects belong on a newer release unless the application vendor says otherwise in writing.",
    "Runtime means the database serves its application, not arbitrary workloads, and CALs for the people and devices reaching it are separate. Keep the sticker with the appliance record and note the application name and version beside it — that pairing is what Runtime licensing is about.",
    "Export a test backup and restore it somewhere else while the application vendor still answers questions about the 2019 engine. Recovery knowledge decays faster than the support calendar.",
  ],
};
