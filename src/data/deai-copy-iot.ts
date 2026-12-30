// Product-page copy for the 12 Windows IoT Enterprise LTSC SKUs.
// Tier note: Entry / Value / High-End are processor-based license tiers for the
// same IoT Enterprise LTSC release, not different feature sets. MultiLanguage
// variants are for deployments that need several display languages in one image.
export interface DeaiCopy {
  lead: string;
  fit: string[];
  skip: string[];
  diff: string;
  activation: string;
  faq: { q: string; a: string }[];
}

export const DEAI_COPY_IOT: Record<string, DeaiCopy> = {
  "win-11-iot-2024-entry": {
    lead: "A menu board should show the menu. Nothing else. This Entry-tier license covers Windows 11 IoT Enterprise LTSC 2024 on a low-power player, the Atom or select Celeron box tucked behind a screen, and Microsoft lists support for this release running to 10 October 2034. Security fixes keep coming; feature churn does not, so the image you test this year is the image still running years later.",
    fit: [
      "Signage players and small information screens built on entry-level processors such as Atom or select Celeron models, where the box only ever plays scheduled content.",
      "A single-purpose terminal you plan to lock down with Assigned Access or Unified Write Filter, then leave alone apart from monthly security updates.",
      "New hardware that already meets Windows 11 requirements, TPM 2.0 included, and will stay in the same role for the life of the installation.",
    ],
    skip: [
      "A desk PC for email, browsing and office work. IoT Enterprise licensing is for a dedicated device function, and a general-purpose computer belongs on Windows 11 Pro instead.",
      "Anything with a Core i3, i5, i7 or stronger processor inside. The tier follows the chip, so that hardware needs Value or High-End, not Entry.",
      "Buyers who want new Windows features every year, or who depend on consumer apps that LTSC builds leave out. Check your app list before ordering, not after.",
    ],
    diff: "Check the chip before anything else. Against Value and High-End, nothing in the operating system changes. Same LTSC 2024 build, same lockdown tools, same support end date. Entry exists because Microsoft prices IoT licenses by processor class, and a small signage chip sits in the lowest x86 band. Buying Entry for a stronger processor is not a saving; it is the wrong license for that device. Tell us the exact CPU model if you are unsure which band it falls in, and we will check before you pay. Against ordinary Windows 11 Pro, the trade is clear: Pro gets feature updates and suits a person at a keyboard, while this build stays frozen apart from security servicing and adds device-lockdown controls Pro does not carry.",
    activation: "Delivery is a license sticker for the device, so keep the sticker with the unit it belongs to and record which serial number it went on. Install from Windows 11 IoT Enterprise LTSC 2024 media that matches this edition; a consumer Windows 11 Pro download is the wrong image and will not take this key. Activate once the player is on the bench, confirm the edition name in Settings, then switch on your write filter or kiosk restrictions and test a cold boot before the screen goes on a wall. If you do not already have a source for the IoT LTSC installation media, ask us before ordering rather than assuming a retail ISO will do.",
    faq: [
      { q: "My signage player has a Celeron. Is Entry always right?", a: "Usually, but not by the badge alone. Microsoft places select Celeron models in Entry and others higher, so send us the full processor model number and we will confirm the tier for that exact chip." },
      { q: "Does Entry miss BitLocker or other Enterprise features?", a: "No. The tier changes the license band tied to the processor, not the feature list. Entry, Value and High-End run the same LTSC 2024 system." },
      { q: "Will this upgrade a player already running Windows 11 Pro?", a: "Treat it as a fresh installation on the correct IoT LTSC image, not an in-place edition upgrade. Back up your signage configuration first, then rebuild and reapply your player settings." },
      { q: "How long do security updates run?", a: "Microsoft lists Windows 11 IoT Enterprise LTSC 2024 support ending 10 October 2034. That is the servicing horizon for this release, whichever processor tier you buy." },
      { q: "Can staff use the player as a spare office PC between campaigns?", a: "That breaks the fixed-purpose basis of the license. If people need a general desktop, license that machine separately with Pro and keep this device doing its one job." },
    ],
  },

  "win-10-iot-2021-entry": {
    lead: "Some terminals still earn their keep on modest hardware and old drivers. For an entry-level processor that must stay on Windows 10, this license covers the IoT Enterprise LTSC 2021 release, and the IoT edition is the one Microsoft keeps servicing until 13 January 2032, long after regular Windows 10 ended. No feature updates arrive to rearrange a working gate, kiosk or check-in screen.",
    fit: [
      "Access-control, parking or visitor check-in terminals on Atom-class or select Celeron hardware, where a card reader or printer driver was validated on Windows 10 and nobody wants to revalidate it.",
      "A fixed-function device that boots into one application and needs keyboard filtering or a write-protected volume so the public cannot wander into Settings.",
      "Fleets being standardised on LTSC 2021 because the application vendor supports that build and the hardware cannot move to Windows 11.",
    ],
    skip: [
      "New designs with years of service ahead on modern silicon. If the board supports Windows 11, LTSC 2024 gives a longer runway than this 2021 release.",
      "Devices carrying Core i3 or stronger processors. Those sit in Value or High-End territory, and an Entry license does not cover them.",
      "Anyone expecting the Microsoft Store, annual feature releases or a desktop for daily office tasks. LTSC is deliberately plain, and the license is for a dedicated function.",
    ],
    diff: "Release age drives this choice. The honest comparison is with LTSC 2024, not with the other 2021 tiers. Entry, Value and High-End of LTSC 2021 are one operating system priced by processor; this page is simply the low-power band. What separates 2021 from the 2024 release is age and hardware: 2021 suits Windows 10-era boards and peripherals, while 2024 demands Windows 11-class hardware with TPM 2.0 and runs support to 2034 instead of 2032. Pick 2021 because your validated stack needs it, not because it looks familiar. Versus Windows 10 Pro, the difference that matters now is time: Pro servicing has ended, whereas this IoT LTSC edition continues receiving security updates into 2032.",
    activation: "You receive a sticker license for one device; photograph it for your asset register, then affix it to the terminal it licenses. Build the machine from Windows 10 IoT Enterprise LTSC 2021 media, because keys for this edition do not activate a Pro or consumer image. After activation, check the edition string in Settings, install your reader and printer drivers, and only then enable Unified Write Filter, since turning it on early makes driver work painful. Test power-cut recovery on the bench. A terminal that comes back clean after the plug is pulled is ready for a lobby; one that has never been tested is a support call waiting to happen.",
    faq: [
      { q: "Is this still supported now that Windows 10 has ended?", a: "Yes, and this is the point of the IoT LTSC edition. Microsoft lists support for Windows 10 IoT Enterprise LTSC 2021 until 13 January 2032, separate from the ended consumer releases." },
      { q: "Which processors belong in Entry?", a: "Entry-level parts such as certain Atom and select Celeron models, plus some low-end AMD series. Borderline chips exist, so share the exact model and we will place it before you order." },
      { q: "Can I move this license to a replacement terminal later?", a: "Plan on the license staying with the device it was applied to. If a terminal is being retired and replaced, talk to us about the replacement unit rather than assuming the sticker transfers." },
      { q: "Does LTSC 2021 get feature updates?", a: "No. It receives security and quality servicing on a fixed feature set, which is exactly why device makers choose it. Your application sees the same Windows year after year." },
      { q: "What if my kiosk app needs a newer browser engine?", a: "Check that before buying. LTSC freezes the platform, so an app that tracks the latest consumer Windows features may be happier on a different edition. Send us the app requirements if you want a second pair of eyes." },
    ],
  },

  "win-10-iot-2019-entry": {
    lead: "Read the date first: support for Windows 10 IoT Enterprise LTSC 2019 ends 9 January 2029. That makes this Entry license a replacement part, not a foundation for a new product. It suits a low-power device already validated on the 1809 build, a ticket validator or vending controller say, where changing the operating system would trigger a recertification nobody budgeted for.",
    fit: [
      "Like-for-like licensing for an existing LTSC 2019 device on an entry-level processor, where the application, drivers and any approvals are tied to that exact build.",
      "A spare or refurbished unit joining a 2019 fleet for its remaining service life, with a retirement or migration date already pencilled in before 2029.",
      "Hardware too old for Windows 11 and too specialised to disturb, running one fixed function behind a locked-down shell.",
    ],
    skip: [
      "Any new deployment. Starting today on a release whose servicing ends in 2029 leaves you a short runway; LTSC 2021 or 2024 is the sensible starting point.",
      "Processors above the entry band. Core i3 and i5 devices need Value, Core i7 and Xeon need High-End, whatever the age of the release.",
      "Buyers hoping a 2019 key will activate a newer LTSC image. Each LTSC release is licensed separately, so the key and the installed build must match.",
    ],
    diff: "The runway here is short. Versus the 2021 Entry license, the operating system here is older, the support horizon is roughly three years shorter, and the only good reason to choose it is an existing validated image you cannot change. Versus Value and High-End within 2019, there is no feature gap at all; the tiers track the processor, and Entry is the low-power band. One more distinction matters in practice: ordinary Windows 10 Enterprise LTSC 2019 and this IoT edition share the same 2029 end date, unlike 2021 where the IoT edition runs far longer. Do not let anyone sell you 2019 on a ten-years-from-now story. The clock started in 2018.",
    activation: "The license arrives as a sticker for the named device, so match it to the unit serial number in your records before it goes near the machine. Installation media must be Windows 10 IoT Enterprise LTSC 2019; a 2021 or 2024 image will reject this key, and a Pro image is the wrong edition entirely. Activate, confirm the edition and build in Settings, then restore your validated application image settings and lockdown policy. Because this release is late in its life, apply the current security updates during the bench build rather than shipping the unit on an old patch level and hoping the site network is kind.",
    faq: [
      { q: "Why buy a 2019 license at all in this decade?", a: "One reason: an existing device or approval is pinned to LTSC 2019 and changing builds costs more than the remaining service life is worth. Outside that case, buy a newer release." },
      { q: "When exactly does support end?", a: "Microsoft lists 9 January 2029 for Windows 10 IoT Enterprise LTSC 2019. Plan migration or retirement ahead of that date; security servicing does not continue past it." },
      { q: "Is Entry missing lockdown features that High-End has?", a: "No. Unified Write Filter, Assigned Access and the rest of the IoT lockdown set are in the release itself. The tier only reflects the processor class being licensed." },
      { q: "Will this key activate LTSC 2021 if I upgrade later?", a: "No. A move to LTSC 2021 or 2024 needs a license for that release. Budget for that when you plan the migration away from 2019." },
      { q: "Can I still get installation media for 2019?", a: "IoT LTSC media comes through device-maker and distributor channels rather than the consumer download pages. If you no longer hold the 2019 image, ask us about media options before ordering the license." },
    ],
  },

  "win-11-iot-2024-high-end": {
    lead: "Machine-vision inspection does not forgive a surprise reboot or a rearranged driver stack. This High-End tier licenses Windows 11 IoT Enterprise LTSC 2024 on the processors that do that work, Core i7, i9, Xeon and their AMD counterparts, with Microsoft servicing the release until 10 October 2034. The Windows stays still. Your validated imaging pipeline can too.",
    fit: [
      "Medical imaging, laboratory analysis or factory inspection systems built on high-performance processors, where the software stack was validated as a whole and must not drift.",
      "A dedicated workstation-class device that runs one heavy application, needs Enterprise management and drive encryption, and will be serviced on a controlled schedule.",
      "OEM equipment shipping with a long support promise, where the 2034 servicing horizon is part of what your customer is buying.",
    ],
    skip: [
      "Engineers who want a general development or office desktop. Fixed-purpose licensing does not cover a machine people use for everything, however powerful it is.",
      "Low-power or mid-range hardware. An Atom player takes Entry and a Core i5 takes Value; High-End covers them, but paying for the top band on a small chip wastes budget.",
      "Projects that depend on consumer Windows features arriving yearly, or on apps distributed only through the Store. LTSC leaves that world behind on purpose.",
    ],
    diff: "Processor power draws the line. High-End is not a richer edition. It is the same LTSC 2024 system as Entry and Value, priced for the fastest processor band, and it covers any processor at or below that band if you standardise on one tier across a product line. The real fork is against Windows 11 Pro or Enterprise on the general channel: those move to a new feature release regularly and suit people, while IoT LTSC freezes features, adds write filtering and kiosk lockdown, and ties the license to a dedicated device. If your validation file mentions a specific build, that freeze is the product. If it does not, ask whether Pro serves you better before paying IoT money.",
    activation: "Expect a sticker license assigned to the individual unit; record it against the system serial number, because auditors for medical and industrial equipment do ask. Install from Windows 11 IoT Enterprise LTSC 2024 media obtained through your device channel, not a retail Pro image, then activate and verify the edition name before loading the application stack. Sequence matters: drivers and calibration first, lockdown and write-filter policies last, with a full power-cycle test at the end. If your build process clones one golden image across many units, confirm with us how each device gets its own license applied before you start cloning.",
    faq: [
      { q: "Our system uses a Xeon. Is High-End mandatory?", a: "Xeon processors sit in the High-End band in Microsoft processor guidance, with a small number of named exceptions lower down. Send the exact model and we will confirm rather than guess." },
      { q: "Does High-End add extra Enterprise features?", a: "No extra features appear. Every tier runs the same LTSC 2024 build with the same management and lockdown tools; the tier follows the processor being licensed." },
      { q: "How does this differ from Windows 11 Enterprise on volume licensing?", a: "Channel and purpose. This is a per-device IoT license for a fixed-function product with a frozen feature set to 2034, not a per-user desktop subscription that moves with an employee." },
      { q: "Can one High-End license cover our whole product range?", a: "One license covers one device, but the High-End tier covers any processor band, so standardising the tier across models is allowed. Each shipped unit still needs its own license." },
      { q: "What support end date should we quote customers?", a: "Microsoft lists 10 October 2034 for Windows 11 IoT Enterprise LTSC 2024. Quote that date, and remember it covers security servicing, not new features." },
    ],
  },

  "win-11-iot-2024-value": {
    lead: "Checkout lanes run on Core i3 and i5 hardware more often than any other chip, and that is exactly the band this Value tier was drawn for. It licenses Windows 11 IoT Enterprise LTSC 2024 for a till or point-of-sale terminal that does one job all day, with security servicing from Microsoft until 10 October 2034 and no feature update landing in the middle of a trading week.",
    fit: [
      "Retail POS terminals on Core i3, Core i5, Ryzen 3 or Ryzen 5 processors, running your till application plus receipt printer, scanner and payment peripherals.",
      "A lane refresh onto Windows 11-class hardware where the estate team wants one frozen image across stores and updates pushed on their schedule, not Microsoft consumer timing.",
      "Terminals that hold payment-adjacent data and need drive encryption and central management, without turning the till into a staff desktop.",
    ],
    skip: [
      "Back-office PCs where managers do email, spreadsheets and browsing. That is general-purpose use; license those machines with Windows 11 Pro.",
      "Small Atom or Celeron terminals, which belong in Entry, and Core i7 lanes, which need High-End. Match the tier to the chip actually fitted.",
      "Stores whose POS vendor only supports a consumer Windows release or demands Store-delivered components. Get the vendor statement in writing before ordering.",
    ],
    diff: "Mid-range chips sit here. Value sits between Entry and High-End on processor class alone. The LTSC 2024 system, the lockdown tools and the 2034 support date are identical across all three, so do not let a feature table talk you into a higher tier for a mid-range chip. A Value license also covers processors in the Entry band, which helps if one store image spans two hardware generations. The bigger decision is IoT LTSC versus Windows 11 Pro on the lane: Pro suits a person and changes features yearly, while this edition freezes the platform, adds write filtering and assigned-access lockdown, and is licensed for the dedicated till function. For a lane that must behave identically in every store, frozen wins.",
    activation: "Each lane gets its own sticker license, so log sticker against till serial number before the hardware leaves the staging bench. Build from Windows 11 IoT Enterprise LTSC 2024 media for this edition; the consumer Pro image from a download page will not accept the key. Activate, verify the edition in Settings, then load POS, printer and scanner drivers and run a full transaction test including a reboot mid-queue. Turn on write filtering only after peripherals behave, and decide where transaction logs live so the filter does not discard data you need. Keep a photographed copy of each sticker with the store asset list.",
    faq: [
      { q: "Our tills mix Core i3 and Celeron models. One tier for both?", a: "Value covers its own band and the Entry band below it, so a single Value tier can license both groups. Each terminal still needs its own individual license." },
      { q: "Is Value a cut-down edition without encryption?", a: "No. BitLocker and the Enterprise management set are part of LTSC 2024 itself, present at every tier. Value describes the processor band, not a feature subset." },
      { q: "Can the till double as the manager office PC after closing?", a: "Not under this license. The device is licensed for its dedicated function, so office work needs a separately licensed computer." },
      { q: "What happens when a lane motherboard is replaced?", a: "Treat the replacement as a licensing event and talk to us before swapping boards across the estate. Do not assume a sticker moves freely between machines." },
      { q: "How long will this release be serviced?", a: "Microsoft lists support for Windows 11 IoT Enterprise LTSC 2024 ending 10 October 2034, covering security updates on the frozen feature set." },
    ],
  },

  "win-10-iot-2021-high-end": {
    lead: "A production cell controller with a Core i7 inside and a decade of expected service is an awkward fit for consumer Windows. This High-End tier licenses Windows 10 IoT Enterprise LTSC 2021 on high-performance processors, and the IoT edition keeps receiving security servicing until 13 January 2032. The feature set stays where your automation vendor validated it.",
    fit: [
      "Industrial automation, CNC or test-rig controllers on Core i7, i9 or Xeon hardware, where motion cards, frame grabbers or fieldbus drivers are qualified on Windows 10.",
      "A dedicated operator station that runs one control application, needs application control policies, and must not change behaviour after an overnight update.",
      "Equipment being built now on Windows 10-era boards that cannot meet Windows 11 hardware requirements but still needs a support horizon into the next decade.",
    ],
    skip: [
      "New machine designs on current silicon. If the controller board supports Windows 11, LTSC 2024 carries support to 2034 and is the better starting point.",
      "Mid-range or entry processors, where Value or Entry is the correct band. High-End covers them, but there is no prize for over-licensing a small chip.",
      "General engineering workstations used for CAD, email and everything else. Fixed-purpose IoT licensing does not stretch to a do-everything desktop.",
    ],
    diff: "Same system, faster silicon inside. Within LTSC 2021, High-End buys no extra features over Entry or Value; it is the processor band for the fastest chips, and it covers every band below it if you standardise. The meaningful contrast is release age. LTSC 2021 runs on Windows 10-era hardware and driver stacks and is serviced to 2032, while LTSC 2024 needs Windows 11-class hardware and runs to 2034. Choose 2021 because a validated driver or vendor statement pins you there. Against Windows 10 Pro the argument is simpler: Pro servicing has ended, so a controller shipping today on Pro starts life unpatched, whereas this IoT edition is serviced for years yet.",
    activation: "The sticker license belongs to the individual controller, so record it with the machine serial number in the build file. Install from Windows 10 IoT Enterprise LTSC 2021 media matched to this edition, since Pro images and other LTSC releases reject the key. Activate before the control software goes on, confirm the edition string, then load drivers in the order your vendor specifies and image the finished system. Apply application-control and write-filter policies at the end of commissioning, not the start, and prove recovery from a power cut with the machine in a safe state. If media for this edition is not already in your build process, raise that with us before ordering.",
    faq: [
      { q: "Why not move the controller to LTSC 2024?", a: "If your drivers and vendor support allow it, do. LTSC 2021 makes sense when a qualified Windows 10 stack or older board blocks the move, and its IoT servicing to 2032 covers the gap." },
      { q: "Does High-End add AppLocker or Device Guard?", a: "Those controls belong to the LTSC 2021 release and are present across tiers. High-End only marks the processor class being licensed, nothing more." },
      { q: "Our controller uses a Xeon with a named exception, we think. How do we check?", a: "Send us the exact processor model. Microsoft guidance names a few Xeon models in lower bands, and we would rather place your chip correctly than sell the wrong tier." },
      { q: "Can we clone one activated image onto every machine?", a: "Cloning the image is a build question; licensing is per device. Each controller needs its own license applied, so agree the process with us before production cloning starts." },
      { q: "What is the support end date for this release?", a: "Microsoft lists 13 January 2032 for Windows 10 IoT Enterprise LTSC 2021. Note the ordinary Enterprise LTSC 2021 ends far sooner; the long date belongs to the IoT edition." },
    ],
  },

  "win-10-iot-2021-value": {
    lead: "Self-checkout and packing stations live in the middle: too much hardware for an entry chip, no need for a flagship processor. This Value tier licenses Windows 10 IoT Enterprise LTSC 2021 on Core i3, i5 and Ryzen 3 or 5 class machines, with the IoT edition serviced by Microsoft until 13 January 2032 and the platform frozen between security updates.",
    fit: [
      "Self-checkout, parcel-locker or warehouse packing stations on mid-range processors, running one customer-facing application with scanner, scale and printer attached.",
      "An existing Windows 10 device fleet being brought onto a supported LTSC release because consumer Windows 10 servicing has ended but the hardware still works.",
      "Stations that need a locked shell, filtered keyboard input and a write-protected system volume so shoppers or agency staff cannot reach the desktop.",
    ],
    skip: [
      "Brand-new stations on Windows 11-capable boards with a long service plan. LTSC 2024 extends support to 2034 and avoids a mid-life migration.",
      "Core i7 or Xeon hardware, which falls in High-End, and any machine people also use as a general office desktop between shifts.",
      "Applications that chase current consumer Windows features or rely on Store installation. LTSC deliberately stands still, and your app has to tolerate that.",
    ],
    diff: "Middle hardware, middle tier pricing. Value is the middle processor band, covering its own class and Entry below it, while the LTSC 2021 system itself is identical at every tier. So the choice on this page is really 2021 versus 2024. The 2021 release fits Windows 10-era peripherals and drivers and is serviced to 2032; the 2024 release needs TPM 2.0-era hardware and runs to 2034. If your scanner and scale drivers are qualified on Windows 10 and the vendor has no Windows 11 statement, 2021 is the pragmatic pick. Compared with Windows 10 Pro, which no longer receives servicing, this IoT edition keeps security updates flowing and adds the lockdown tools a public-facing station needs.",
    activation: "One sticker license per station, logged against the asset tag before deployment. Build each unit from Windows 10 IoT Enterprise LTSC 2021 media for this edition, because neither a Pro image nor a different LTSC year will activate with this key. After activation, check the edition in Settings, attach every peripheral, and run the station through a complete customer journey including payment failure and receipt reprint. Enable the write filter and shell lockdown only once that journey passes, and test that a power cut returns the station to its start screen without staff help. Photograph each sticker for the estate register.",
    faq: [
      { q: "Our stations have Core i5 chips. Is Value the right band?", a: "Yes, Core i3 and i5 processors are the textbook Value class in Microsoft guidance, along with Ryzen 3 and 5. Share the exact model if you want us to double-check a variant." },
      { q: "Does Value include Unified Write Filter?", a: "Yes. Write filtering, keyboard filtering and assigned access are features of the LTSC 2021 release at every tier, not rewards for buying a higher band." },
      { q: "We are replacing Windows 10 Pro on existing stations. Is this an upgrade key?", a: "Plan a rebuild onto the IoT LTSC 2021 image rather than an in-place edition change. Export your station configuration first, then reapply it on the new build." },
      { q: "How long is this release supported?", a: "Microsoft lists Windows 10 IoT Enterprise LTSC 2021 support ending 13 January 2032. That long horizon applies to the IoT edition specifically." },
      { q: "Can supervisors browse the web on the station between customers?", a: "That is general-purpose use and sits outside fixed-purpose licensing. Give supervisors a separately licensed PC and keep the station locked to its job." },
    ],
  },

  "win-11-iot-ml-high-end": {
    lead: "Export equipment has a language problem before it has a Windows problem. This MultiLanguage High-End license covers Windows 11 IoT Enterprise LTSC 2024 on Core i7, i9 or Xeon class hardware where one product image must present its interface in several languages, with Microsoft servicing the release until 10 October 2034. One build to validate, whichever country the crate lands in.",
    fit: [
      "Medical, laboratory or industrial systems sold into multiple regions, where operators expect the device interface in their own language and the processor is high-performance class.",
      "An OEM product line that wants a single golden image for every market, with display language selected at commissioning rather than separate builds per country.",
      "Dedicated equipment with a long support promise, where the frozen LTSC feature set and 2034 servicing date are written into customer contracts.",
    ],
    skip: [
      "Single-market products. If every unit ships with one display language, the standard High-End license for LTSC 2024 is the simpler buy.",
      "Mid-range or entry processors, which belong in the MultiLanguage Value or Entry tiers. Language needs do not move a chip into a higher band.",
      "General-purpose workstations for staff who happen to work in several languages. That is a desktop licensing question, and Windows 11 Pro is the place to start.",
    ],
    diff: "Keep those two axes apart. Two choices are bundled on this page, so separate them. High-End is the processor band, identical in system features to the other tiers. MultiLanguage is the deployment variant for images carrying several display languages. Neither changes the LTSC 2024 support end date of 10 October 2034, and neither turns the device into a general desktop. Against the standard High-End SKU, you are paying for language flexibility in the image, not for extra Windows capability. Before ordering, confirm the specific languages your product needs are covered by the image you will deploy; if a language matters for a regulatory label or safety screen, get that confirmed in writing from us first.",
    activation: "The sticker license is assigned per unit, so tie it to the device serial number in your production record, especially where units cross borders. Install from Windows 11 IoT Enterprise LTSC 2024 MultiLanguage media matching this variant, since a single-language or Pro image is not the same build. Activate, verify the edition, then set the display language for the destination market and walk every operator screen, including error dialogs and service menus, in that language. Apply lockdown policies after language checks, because a half-translated service screen discovered on site is an expensive flight. Keep the sticker photograph with the export paperwork.",
    faq: [
      { q: "Which languages are included?", a: "Ask us to confirm your exact language list against the MultiLanguage image before ordering. Do not assume a language is present because Windows generally offers it elsewhere." },
      { q: "Does MultiLanguage change the processor tier rules?", a: "No. The tier still follows the chip, and High-End remains the band for Core i7, i9, Xeon and comparable processors. Language and processor class are separate axes." },
      { q: "Can the operator switch language later in the field?", a: "That depends on how you build and lock down the image. Decide during design whether language is fixed at commissioning or user-selectable, then test both paths before shipping." },
      { q: "Is the support period the same as standard LTSC 2024?", a: "Yes. Microsoft lists Windows 11 IoT Enterprise LTSC 2024 support ending 10 October 2034, and the language variant does not shorten or extend that." },
      { q: "We sell one model in one country but staff speak three languages. Do we need this?", a: "Probably not. MultiLanguage earns its place when the shipped product image must serve several markets. A single-market device usually takes the standard tier for its processor." },
    ],
  },

  "win-11-iot-ml-value": {
    lead: "A retail chain crossing a border should not need two till images. This MultiLanguage Value license covers Windows 11 IoT Enterprise LTSC 2024 on Core i3, i5 or Ryzen 3 and 5 class terminals where one deployment image serves stores in more than one language, and Microsoft services the release until 10 October 2034. Same lane behaviour, local words on screen.",
    fit: [
      "POS or service-counter terminals rolled out across countries from one image, with the display language set per store during installation.",
      "Mid-range hardware estates where head office wants a frozen LTSC platform, central update control and identical peripheral behaviour in every market.",
      "Franchise or dealer networks where local operators need their own language but support teams refuse to maintain a build per territory.",
    ],
    skip: [
      "Single-country estates. If every terminal shows the same language, the standard Value tier for LTSC 2024 does the job without the language variant.",
      "Entry-level Celeron terminals or Core i7 lanes, which sit in the MultiLanguage Entry and High-End bands respectively. Check the fitted chip, not the store format.",
      "Back-office machines used for email and documents in several languages. General desktop work belongs on Pro licensing, not a fixed-purpose IoT license.",
    ],
    diff: "Language and processor differ. Read this SKU as two independent facts. Value is the mid-range processor band, covering Entry chips below it, with the same LTSC 2024 features as every tier. MultiLanguage describes the image variant carrying several display languages. Support still ends 10 October 2034, lockdown tools are unchanged, and the license still covers a dedicated device function only. Versus standard Value, the question is purely whether one image must serve multiple language markets. Versus Windows 11 Pro on the counter, the difference is the frozen platform and device lockdown, traded against yearly feature changes your till vendor probably never asked for. Confirm your required languages with us before ordering; assumptions here strand a store opening.",
    activation: "Log each sticker license against the terminal serial number and the store it is bound for. Deploy from Windows 11 IoT Enterprise LTSC 2024 MultiLanguage media, because this variant key expects that image rather than a single-language build or a Pro download. Activate at staging, set the store language, then run the full basket journey in that language, including refunds, error prompts and end-of-day reports. Lock the shell and write filter after the language pass, and photograph the sticker into the asset record. If your rollout clones one image, agree with us how each terminal receives its own license before the first pallet ships.",
    faq: [
      { q: "Can one image really serve all our countries?", a: "That is the purpose of the MultiLanguage variant, provided your language list is covered. Send us the list and we will confirm coverage before you commit the rollout." },
      { q: "Does Value limit which languages we can use?", a: "No. Value is about the processor class. Language coverage comes from the MultiLanguage image, and the two choices do not restrict each other." },
      { q: "What if a store later moves to a different language?", a: "Plan for language to be set at deployment and changed only through your managed image process. Test a language change on a bench terminal before promising it to store operations." },
      { q: "Is encryption included at the Value tier?", a: "Yes. Drive encryption and Enterprise management are part of LTSC 2024 at every tier. The band reflects the chip, not a feature ladder." },
      { q: "How long does Microsoft service this release?", a: "Support for Windows 11 IoT Enterprise LTSC 2024 is listed until 10 October 2034, covering security updates on the frozen feature set." },
    ],
  },

  "win-11-iot-ml-entry": {
    lead: "Transit hubs and hospital lobbies ask the same small box to speak to everyone. This MultiLanguage Entry license covers Windows 11 IoT Enterprise LTSC 2024 on Atom or select Celeron class hardware where a kiosk or information screen must offer several display languages from one image, serviced by Microsoft until 10 October 2034. Low power, many tongues, one job.",
    fit: [
      "Wayfinding, queueing or information kiosks in transport, healthcare or public buildings, built on entry-level processors and used by visitors in several languages.",
      "A single kiosk image deployed across sites or countries, with language chosen by the visitor or set per location at installation.",
      "Small fixed-function terminals that need a locked shell and write protection, on hardware that already meets Windows 11 requirements including TPM 2.0.",
    ],
    skip: [
      "Kiosks serving one language only. The standard Entry license for LTSC 2024 is the straightforward choice there.",
      "Terminals with Core i3 or stronger processors, which need the MultiLanguage Value or High-End band. A language requirement never demotes a chip.",
      "Staff-facing PCs where people browse, write documents and switch languages for office work. That is general-purpose use and belongs on Pro.",
    ],
    diff: "Small chip, many visitor languages. Entry names the low-power processor band; MultiLanguage names the image variant. Everything else, the LTSC 2024 build, the lockdown set and support to 10 October 2034, matches the other tiers exactly. So compare this page with standard Entry on language needs alone, and with MultiLanguage Value on processor class alone. Against a consumer Windows 11 installation on the same kiosk, the IoT edition freezes features, removes the yearly churn that breaks kiosk shells, and licenses the box for its dedicated public function. One caution: language coverage is a property of the deployed image, so confirm each language your visitors need with us before ordering, particularly less common ones.",
    activation: "Assign the sticker license to the kiosk serial number and keep a photo in the site asset file. Install from Windows 11 IoT Enterprise LTSC 2024 MultiLanguage media matched to this variant; a single-language image or consumer download will not do. Activate on the bench, then step through the whole visitor journey in every offered language, watching for truncated labels and untranslated error text. Set the default language for the location, enable assigned-access lockdown and the write filter, and pull the power to prove the kiosk returns to its start screen unaided. Only then bolt it to the floor.",
    faq: [
      { q: "Which visitor languages can we offer?", a: "Confirm your list with us against the MultiLanguage image before ordering. Coverage is broad, but a specific language your site promises should be verified, not assumed." },
      { q: "Does Entry restrict the kiosk software we can run?", a: "The tier restricts nothing in the operating system. Performance limits come from the small processor itself, so test your kiosk application on the actual hardware." },
      { q: "Can visitors switch language mid-session?", a: "That is a design choice in your kiosk application and image configuration. Build it deliberately and test that the session resets cleanly for the next visitor." },
      { q: "What support horizon do we plan around?", a: "Microsoft lists Windows 11 IoT Enterprise LTSC 2024 support ending 10 October 2034. Security servicing continues to that date; features stay frozen." },
      { q: "Our kiosk chip is a newer Celeron. Still Entry?", a: "Not automatically. Select Celeron models sit in Entry and others higher, so send the exact model number and we will place it before you buy." },
    ],
  },

  "win-10-iot-2019-high-end": {
    lead: "Some instruments cannot be revalidated just because an operating system aged. This High-End tier licenses Windows 10 IoT Enterprise LTSC 2019 on Core i7, i9 or Xeon class hardware, for equipment whose approvals, drivers or customer contracts are pinned to the 1809 build. Be clear-eyed about the horizon though: Microsoft support for this release ends 9 January 2029.",
    fit: [
      "Laboratory, semiconductor or test equipment on high-performance processors, where the validated software stack names LTSC 2019 and changing builds means repeating qualification.",
      "Replacement or spare systems that must match an installed 2019 fleet exactly, with a funded migration or retirement plan ahead of the 2029 support end.",
      "Dedicated control or analysis stations that run one application, need application-control policies, and sit on a network segment managed with the end date in mind.",
    ],
    skip: [
      "New equipment designs. A fresh product starting on a release serviced only to 2029 inherits a deadline; LTSC 2021 or 2024 is where new designs belong.",
      "Mid-range and entry processors, which take Value or Entry within 2019. High-End covers them, but matching the band is cheaper and cleaner for audits.",
      "Anyone hoping this key activates a newer LTSC release later. Each LTSC year is licensed separately, so migration means a new license.",
    ],
    diff: "Validation makes the whole case. High-End within 2019 is purely the top processor band; the system, lockdown tools and 2029 end date are the same at Entry and Value. The comparisons that matter are across years. LTSC 2021 runs a newer Windows 10 build with IoT servicing to 2032, and LTSC 2024 moves to Windows 11 hardware with support to 2034. Staying on 2019 is defensible only when validation evidence pins you there, and even then the remaining runway is short enough that migration planning should start with this purchase, not after it. Note also that ordinary Enterprise LTSC 2019 shares the same 2029 end date, so the IoT edition buys device licensing terms here, not extra years.",
    activation: "Record the sticker license against the instrument serial number in the device history file, where quality auditors will look for it. Install from Windows 10 IoT Enterprise LTSC 2019 media for this edition, since other LTSC years and Pro images reject the key. Activate, confirm edition and build, then restore the validated application configuration and apply current security updates before the system rejoins any network. Re-run your acceptance checks after patching, because a late-life release still changes under servicing. If your organisation no longer holds 2019 installation media, raise that with us before ordering rather than discovering it during a breakdown.",
    faq: [
      { q: "Why would anyone license 2019 now?", a: "Validated equipment. When approvals or drivers are tied to the 1809 build and requalification costs more than the remaining service life, a matching license is the rational purchase." },
      { q: "When does support end, exactly?", a: "Microsoft lists 9 January 2029 for Windows 10 IoT Enterprise LTSC 2019. After that date, plan on no further security servicing for this release." },
      { q: "Does High-End include features Entry lacks?", a: "No. Application control, write filtering and the rest of the lockdown set ship in the release itself. High-End marks the processor class, nothing else." },
      { q: "Can we upgrade this system to LTSC 2021 later on the same license?", a: "No. Moving to LTSC 2021 or 2024 requires a license for that release. Include that cost in the migration plan you make alongside this purchase." },
      { q: "Our processor is a Xeon. Any chance it sits in a lower band?", a: "A few named Xeon models appear in lower bands in Microsoft guidance. Send the exact model and we will confirm the correct tier for your instrument." },
    ],
  },

  "win-10-iot-2019-value": {
    lead: "Building automation panels tend to outlive the Windows release they shipped with. This Value tier licenses Windows 10 IoT Enterprise LTSC 2019 on Core i3, i5 or Ryzen 3 and 5 class hardware for an existing operator panel or controller already standardised on the 1809 build. Microsoft services this release until 9 January 2029, so treat the purchase as bridge time, not a fresh start.",
    fit: [
      "Replacement panels or spare controllers joining an installed LTSC 2019 estate, where the building management application and its drivers are qualified on that build.",
      "Mid-range dedicated terminals that must stay identical to sister sites until a planned estate-wide migration, with the 2029 date already in the asset plan.",
      "Fixed-function stations on Windows 10-era hardware that cannot move to Windows 11 and need a locked shell for operators.",
    ],
    skip: [
      "New installations with a long expected life. Starting on 2019 now strands you at the 2029 support end; LTSC 2021 or 2024 gives years more runway.",
      "Core i7 or Xeon hardware, which belongs in High-End, and small entry processors, which belong in Entry. The band follows the chip in the panel.",
      "Panels that staff also use as general office computers. Fixed-purpose IoT licensing covers the dedicated function, not email and browsing between alarms.",
    ],
    diff: "This buys bridge time only. Value is the middle processor band, covering Entry chips below it, and the LTSC 2019 system is identical across all three tiers, lockdown tools and support date included. The real decision is the year. LTSC 2021 offers a newer build with IoT servicing to 2032, and LTSC 2024 requires Windows 11-class hardware and runs to 2034. Choose 2019 only to match an estate you are deliberately keeping uniform for its remaining life. Against Windows 10 Pro there is no contest on servicing, since Pro has ended while this IoT edition runs to 2029, but that remaining window is short enough that whoever signs the order should also sign the migration plan.",
    activation: "Tie the sticker license to the panel serial number and site name in your asset register before the unit leaves the workshop. Build from Windows 10 IoT Enterprise LTSC 2019 media matched to this edition; a Pro image or another LTSC year will not activate. Once activated, verify the edition in Settings, restore the operator application and site configuration, and bring security updates current during the bench build. Test alarm handling and recovery after a power interruption, then enable shell lockdown and write filtering. Photograph the sticker for the site file, because panels get swapped at 2 a.m. and records made in daylight are the ones that hold up.",
    faq: [
      { q: "Our panels run Core i5 chips. Is Value correct?", a: "Yes, Core i3 and i5 processors are the standard Value class, with Ryzen 3 and 5 alongside. Send an exact model if a variant looks borderline." },
      { q: "How much support life is left in 2019?", a: "Microsoft lists support ending 9 January 2029 for Windows 10 IoT Enterprise LTSC 2019. Buy it as bridge time with a migration date attached." },
      { q: "Does Value miss write filtering or kiosk mode?", a: "No. Those lockdown features are in the LTSC 2019 release at every tier. Value describes the processor band being licensed." },
      { q: "Should a new site use this to match older sites?", a: "Only if uniformity really outweighs the short runway, and the estate migration is already scheduled. Otherwise start the new site on LTSC 2021 or 2024." },
      { q: "What happens after January 2029?", a: "Security servicing for this release stops. The panel will still run, but it should by then be migrated, replaced or isolated under a risk decision your organisation has made explicitly." },
    ],
  },
};
