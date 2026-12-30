// Product-page copy, Server IoT + SQL Runtime group (de-AI batch 1, 2026-12-30).
// Structure per slug: lead, fit[3], skip[3], diff[], activation, faq[4-6].
// No prices in copy (interface price only). Facts: products.ts / product-details.ts specs
// (16-core, sticker delivery; SQL Runtime = Standard edition, Server/CAL model),
// Microsoft lifecycle cutoffs checked 2026-12-30.

export const DEAI_COPY_SERVER: Record<string, any> = {
  'win-svr-iot-2025': {
    lead: 'Windows Server IoT 2025 Standard, licensed for 16 cores, with the key delivered on a sticker. This is the current release, and the calendar is its strongest argument: security updates run to November 14, 2034, so a box you commission now is not facing a forced migration in three years. It is built for dedicated jobs — an industrial server, an edge gateway, a line-side appliance — rather than as a general office workhorse. Dedicated jobs only, really.',
    fit: [
      'New appliance, decade-long posting. The hardware will sit in place for years, and nobody wants an OS swap mid-life.',
      'A server with up to 16 physical cores. One pack covers that machine. Count cores before ordering, not after the invoice arrives.',
      'Azure Arc managing scattered boxes. Newest release underneath that management from day one.',
    ],
    skip: [
      'You need Datacenter behaviour — dense virtualisation, many Windows VMs on one host. Standard edition rights cover two virtual instances, and pretending otherwise gets expensive at audit time.',
      'The server has more than 16 cores and no budget for extra core packs. Under-licensing cores is the classic Server mistake.',
      'Client access expected included. It is not: CALs for connecting users and devices are separate, and none come here.',
    ],
    diff: [
      'Against 2022: three extra years. Security updates to November 2034 instead of October 2031, plus current hardware and driver support.',
      'Against Datacenter: Standard caps your virtualisation rights at two Windows Server virtual instances on the licensed host. Datacenter removes that ceiling and charges accordingly.',
      'IoT here means the embedded channel of Windows Server, aimed at fixed-purpose devices. The server roles themselves are the familiar Standard set — Active Directory, file services, Hyper-V, containers.',
    ],
    activation:
      'The key arrives on a sticker, so keep the physical label with the machine records once it lands. Photograph it as backup. Install the matching Windows Server IoT 2025 Standard edition — a key for this edition will not activate a Datacenter install or a different year — then enter the key and activate. Sort your CAL count in parallel: every user or device reaching this server needs covering, and this SKU includes none. A sticker key that refuses the matching edition gets swapped, or the payment returned, inside 14 days.',
    faq: [
      {
        q: 'Are CALs included in this license?',
        a: 'No CALs in this pack. This is the 16-core server license only, and connecting users and devices need their own CALs counted before deployment.',
      },
      {
        q: 'My server has 24 cores. Is one pack enough?',
        a: 'No. Sixteen cores is what this pack licenses, and every physical core in the box must be covered, so a 24-core server needs additional core licensing on top.',
      },
      {
        q: 'How long does Microsoft support this release?',
        a: 'Security updates run to November 14, 2034, with mainstream support to November 13, 2029. That long runway is the main reason to choose 2025 for a new build. Long runway, fewer migrations.',
      },
      {
        q: 'How is the key delivered?',
        a: 'It arrives on a sticker. Plan your install window around the label arriving, and file it with the asset record — a lost sticker key is a miserable thing to reconstruct.',
      },
      {
        q: 'Can I run virtual machines on it?',
        a: 'Yes, within Standard limits: two Windows Server virtual instances on the licensed host, plus the host itself if it only runs the virtualisation role. Heavy VM density belongs on Datacenter.',
      },
    ],
  },

  'win-svr-iot-2022': {
    lead: 'Windows Server IoT 2022 Standard for 16 cores, key on a sticker. Plenty of industrial kit is certified against exactly this release, and that certification — not novelty — is the reason to buy it in 2026. Mainstream support ended in October 2026, so the release now receives security updates only, running to October 14, 2031. Five years of patches is a workable horizon. It is not a decade. Certification decides this one.',
    fit: [
      'Vendor image validated on 2022. Appliance, controller or gateway drivers approved for this release and nothing newer.',
      'Matching the fleet matters here. A spare or replacement node that mirrors its siblings beats one odd machine on a different release.',
      'Fixed-purpose box, 16 cores maximum. Secured-core protections and Azure Arc management, no platform change required.',
    ],
    skip: [
      'A brand-new deployment expected to run untouched past 2031. The 2025 release buys three more years of updates for the same 16-core shape.',
      'Hosts planned around many Windows VMs. Standard edition covers two virtual instances; beyond that you are shopping in Datacenter territory.',
      'Anyone assuming CALs ride along. They do not — user and device CALs for whoever connects are separate, and this SKU includes none.',
    ],
    diff: [
      'Against Server IoT 2025: same Standard role set in broad terms, shorter support runway — October 14, 2031 against November 14, 2034 — and an older driver base.',
      'Against the 2019 release: secured-core server protections and Azure Arc management arrived with this generation, and the patch horizon stretches almost three years further.',
      'Edition beats year here. Standard means two Windows Server virtual instances, cores counted across every physical core in the box.',
    ],
    activation:
      'Wait for the sticker, then install the Windows Server IoT 2022 Standard edition that matches it; keys do not cross years or editions, and a Datacenter image will reject this one. Enter the key, activate, and record the label against the asset number. Future audits start there. In parallel, count the users and devices that will connect and make sure CALs cover them, since none come in this pack. Tell us within 14 days if the matching edition rejects the key and we sort a replacement or a refund.',
    faq: [
      {
        q: 'Is Server 2022 still receiving updates?',
        a: 'Security updates, yes, until October 14, 2031. Mainstream support ended in October 2026, so expect patches for vulnerabilities rather than new features or design changes.',
      },
      {
        q: 'Why buy 2022 when 2025 exists?',
        a: 'Certification, almost every time. If your appliance vendor, driver set or application is validated on 2022, matching that beats chasing the newer release and revalidating everything.',
      },
      {
        q: 'Does this cover the people connecting to the server?',
        a: 'No. This licenses the server itself for 16 cores. Each user or device accessing it needs a CAL, bought separately — build that count into the project budget. Count heads and devices.',
      },
      {
        q: 'What does the 16-core part actually limit?',
        a: 'The physical cores in the server. Up to 16 are covered by this pack; a bigger processor count needs extra core licenses, however lightly the machine is loaded.',
      },
      {
        q: 'Email delivery, or something physical?',
        a: 'Physical, on a sticker. The key comes on a label, so schedule the build around it arriving and keep the label with the machine paperwork afterwards.',
      },
    ],
  },

  'win-svr-iot-2019': {
    lead: 'Windows Server IoT 2019 Standard, 16 cores, sticker key. Let us be blunt about the dates: extended support ends January 9, 2029, which leaves roughly two years of security updates from the end of 2026. That makes this a matching-and-maintenance purchase — keeping a certified legacy setup licensed — rather than the foundation for anything new. Priced and planned with eyes open, it still has a job. Plan the exit now.',
    fit: [
      'Legacy application, certified on 2019 only. Revalidating on a newer release would cost more than this license ever will.',
      'Like-for-like replacement node. The 2019 fleet already has its migration date set before January 2029.',
      'Isolated box, known workload. Limited network exposure, up to 16 cores, and a retirement plan attached to the asset record.',
    ],
    skip: [
      'Any new deployment, honestly. Starting a server with about two years of patches left is borrowing trouble at a discount.',
      'Internet-facing roles or anything holding data you would mind losing, unless the box is segmented and the exit date is already booked.',
      'Many Windows VMs planned. Or CALs assumed bundled — Standard allows two virtual instances, and CALs are separate, none included.',
    ],
    diff: [
      'Against Server IoT 2022: no secured-core generation protections, an older driver and hardware base, and a support end of January 9, 2029 instead of October 14, 2031.',
      'Against Server IoT 2025: six fewer years. Security updates end nearly six years sooner, while core count and Standard shape stay identical.',
      'Unchanged: sixteen cores per pack. Every physical core counted, CALs still required on top for access.',
    ],
    activation:
      'The key is on a sticker, so the install waits for the label. Load the Windows Server IoT 2019 Standard edition to match — this key activates nothing else, not 2022, not Datacenter — then enter it and activate. Dates belong in records. Note the January 2029 support end in the asset record while you are there, and check CAL coverage for connecting users and devices, since this pack contains none. If activation fails on the correct edition, a replacement sticker or a refund follows within 14 days.',
    faq: [
      {
        q: 'How much support life is left in Server 2019?',
        a: 'Security updates until January 9, 2029. After that date Microsoft patches stop, so any machine still running it should be isolated, retired or migrated by then. Two years, roughly speaking.',
      },
      {
        q: 'Why would anyone buy this now?',
        a: 'Certification and matching. When a vendor application is validated only on 2019, or a fleet must stay uniform until a planned migration, the older release is the correct tool. Habit does not count.',
      },
      {
        q: 'Are CALs part of this purchase?',
        a: 'No CALs included here. This is the 16-core server license on a sticker, and connecting users and devices need their own.',
      },
      {
        q: 'Can this key activate Server 2022 instead?',
        a: 'No. Keys are tied to their edition and release, so a 2019 Standard key only activates a 2019 Standard install. Order the year you actually run. Year and edition both bind.',
      },
      {
        q: 'Is Datacenter available in this listing?',
        a: 'No, this is Standard edition, with Standard virtualisation rights of two Windows Server virtual instances. Dense VM hosts need a different license.',
      },
    ],
  },

  'sql-svr-2022-runtime': {
    lead: 'SQL Server 2022 Standard in its Runtime form, delivered as a sticker key. Runtime is the word to slow down on: this license exists to run the application it was supplied with, under the Server/CAL model, in the Standard edition only. It is not a cut-price general-purpose SQL Server for whatever database you dream up next, and it is not licensed per core. Runtime means restricted rights.',
    fit: [
      'Vendor names the requirement. An embedded or edge application ships expecting SQL Server 2022 Standard runtime underneath it.',
      'One appliance, one application. The database serves that application, and the user count stays small enough to CAL properly.',
      'Standardising on the 2022 engine. Ledger tables, intelligent query processing and Always On availability groups, inside a vendor solution.',
    ],
    skip: [
      'Building your own product or internal system on top of it. Runtime rights cover the supplied application, not your next development project.',
      'Enterprise features are required. Or workloads outgrowing Standard core and memory caps — runtime has no Enterprise flavour here.',
      'Anyone counting this as the whole licensing bill. CALs still apply here. Users and devices need them, and none are included in this SKU.',
    ],
    diff: [
      'Against a full SQL Server 2022 Standard license: same engine family, narrower rights. Runtime ties the database to its application; a full license lets you run databases of your own choosing.',
      'Against 2019 runtime: newer engine, longer horizon. Support to January 11, 2033 instead of January 8, 2030, mainstream to January 2028.',
      'Against per-core licensing: this SKU is Server/CAL only. There is no core-count maths to do, but there is a CAL count, and it is yours to get right.',
    ],
    activation:
      'The key arrives on a sticker; keep it with the appliance records. Paperwork outlives staff turnover. Install SQL Server 2022 Standard to match — the runtime key belongs to that edition and year — and enter the key during setup. Then do the unglamorous part: list every user and device that will reach the database through the application and confirm CAL coverage, because this purchase includes the server side only. Should the matching edition refuse the key, a replacement or your money back follows inside 14 days.',
    faq: [
      {
        q: 'What does Runtime actually restrict?',
        a: 'The application. A runtime license covers SQL Server running the solution it was supplied with; using it as a general database server for your own systems needs a full SQL Server license instead.',
      },
      {
        q: 'Is this Standard or Enterprise?',
        a: 'Standard, and only Standard. Runtime in this listing comes in the Standard edition under Server/CAL licensing — there is no Enterprise or per-core variant of this SKU. Standard only, no exceptions.',
      },
      {
        q: 'Do I still need CALs?',
        a: 'Yes. Server/CAL licensing means the server license plus a CAL for each user or device accessing it, and this SKU includes no CALs.',
      },
      {
        q: 'How long is SQL Server 2022 supported?',
        a: 'Extended support runs to January 11, 2033, with mainstream support to January 11, 2028. That is the longest runway of the two runtime releases we list.',
      },
      {
        q: 'How does the key reach me?',
        a: 'It comes on a sticker. Plan the deployment around the label arriving, and file it against the machine it licenses — runtime paperwork gets asked about precisely when nobody can find it.',
      },
    ],
  },

  'sql-svr-2019-runtime': {
    lead: 'SQL Server 2019 Standard Runtime, sticker key, Server/CAL model. The honest framing: this exists for applications certified against the 2019 engine, not because 2019 is where a new project should start. Extended support runs to January 8, 2030. Security updates only, since mainstream support ended in February 2025. Runtime rights tie the database to the application it was supplied with. Legacy matching, nothing more.',
    fit: [
      'The vendor validated 2019 only. Moving the engine means revalidating the whole solution, so nobody volunteers for that project.',
      'Matching node, existing installation. Upgrade or retirement already dated before January 2030.',
      'Contained database, countable users. Every user and device can be listed by name and covered with CALs.',
    ],
    skip: [
      'New development deserves better. Starting on an engine in extended support, with patches ending in January 2030, saddles the project with a migration before it grows up.',
      'General-purpose database server wanted. Running your own applications on it sits outside runtime rights, however well the engine would cope.',
      'Standard caps already pressing. Core and memory limits, or Enterprise features needed — this SKU is Standard only, Server/CAL only.',
    ],
    diff: [
      'Against the 2022 runtime: an older engine, no ledger tables, and support ending January 8, 2030 rather than January 11, 2033. The license shape — Standard, Server/CAL, application-bound — is the same.',
      'Against a full 2019 license: your choice. Full licenses run databases you choose; runtime runs the supplied application and nothing beyond it.',
      'Mainstream support ended in February 2025. Security patching is all that remains now, and feature requests stopped being part of the deal.',
    ],
    activation:
      'Wait for the sticker, then install SQL Server 2019 Standard so edition and year match the key, entering it during setup. A 2019 runtime key does not activate a 2022 install, and the reverse holds too. Match year before installing anything. Count users and devices. Everyone reaching the database through the application needs CAL coverage, and none is included here. File the sticker with the asset record. Someone will ask eventually. Tell us within 14 days if the matching edition rejects the key and we sort a replacement or a refund.',
    faq: [
      {
        q: 'Can I develop my own application on this?',
        a: 'No, not your own systems. Runtime licensing covers SQL Server running the application it was supplied with; your own systems need a full license.',
      },
      {
        q: 'Which edition and licensing model is this?',
        a: 'Standard edition, Server/CAL model. That is the only form this SKU takes — no Enterprise variant, no per-core option.',
      },
      {
        q: 'Are CALs included?',
        a: 'No. This purchase is the server side of Server/CAL licensing. Every user or device accessing the database needs a CAL bought separately. Server side only, remember.',
      },
      {
        q: 'How long will Microsoft patch SQL Server 2019?',
        a: 'Until January 8, 2030, security updates only. Mainstream support ended in February 2025, so plan any long-lived deployment around that 2030 wall. That wall is fixed.',
      },
      {
        q: 'Why not just take the 2022 runtime?',
        a: 'Take it, unless your application is certified on 2019. Matching a validated engine is a sound reason; habit is not, and 2022 carries three more years of support. Three years is three years.',
      },
    ],
  },
};
