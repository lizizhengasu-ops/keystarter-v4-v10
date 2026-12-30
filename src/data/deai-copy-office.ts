// Product-page copy, Office + bundle/multi-PC group (de-AI batch 1, 2026-12-30).
// Structure per slug: lead, fit[3], skip[3], diff[], activation, faq[4-6].
// No prices in copy (interface price only). Facts: products.ts / product-details.ts specs,
// Microsoft support cutoffs (Office 2019: 2025-10-14, Office 2021: 2026-10-13).

export const DEAI_COPY_OFFICE: Record<string, any> = {
  'office-2019-pro-plus': {
    lead: 'One PC, one payment, done. That is the deal here, and it comes with a catch we would rather state up front: Microsoft stopped supporting Office 2019 on October 14, 2025, so Word, Excel, PowerPoint, Outlook, OneNote, Publisher and Access keep running, but no new security patches arrive. Buy it for what it still does well — local documents on a machine you control — not as a long-term platform.',
    fit: [
      'A desktop that mostly opens local files: invoices in Excel, letters in Word, an old Access database nobody wants to rebuild.',
      'Publisher or Access required. Cheaper editions drop both, usually discovered mid-deadline.',
      'The PC is settled. Same desk, same user, no plan to hand the machine around or rebuild it next spring.',
    ],
    skip: [
      'Anything exposed to untrusted files all day. With patches finished in October 2025, a mailbox full of stranger attachments is a bad match.',
      'You live in shared documents and expect co-authoring to behave like the subscription version. It will not.',
      'A Mac, a tablet, or a second laptop also needs Office. This key covers one Windows PC, full stop.',
    ],
    diff: [
      'Against Office 2021: Excel here has no XLOOKUP, no dynamic arrays and no LET function, so newer workbook formulas can land as errors instead of answers.',
      'Support ended a year earlier than the 2021 release — October 14, 2025 against October 13, 2026 — which matters if your workplace policy cares about patch status.',
      'The app list is the same seven programs, Publisher and Access included; the gap is age and functions, not missing apps, which is why the decision usually comes down to formulas and patch policy rather than the box contents.',
    ],
    activation:
      'Redeem the key against a Microsoft account first, then install from that account and sign in with it on the PC. Two traps account for most failures: an account whose country does not match the key region, which Microsoft can refuse at redemption, and a leftover trial or older Office install confusing setup — remove that before you start. Keep the account login somewhere safe. Paper beats memory here. Reinstalling later means signing back into the same account, and losing it makes recovery painful. If activation still fails after that, we replace the key or refund you within 14 days.',
    faq: [
      {
        q: 'Does Office 2019 still work after support ended?',
        a: 'Yes, the programs keep opening and editing files. What ended on October 14, 2025 was Microsoft support: no security patches, no fixes, so the risk grows the longer the PC handles files from other people. The risk is yours now.',
      },
      {
        q: 'Is Access really included?',
        a: 'It is. Professional Plus carries Access and Publisher alongside Word, Excel, PowerPoint, Outlook and OneNote, which is exactly why people still hunt this edition down for one stubborn database.',
      },
      {
        q: 'Can I put it on my Mac as well?',
        a: 'No. This is a Windows PC license for one machine, and Access and Publisher have no Mac versions in any case.',
      },
      {
        q: 'What happens if I replace the PC?',
        a: 'Plan on one PC. The key is redeemed into a Microsoft account, so keep that account and ask us before assuming a move will go through — do not buy this expecting to hop between machines.',
      },
      {
        q: 'Redemption says the region does not match. Now what?',
        a: 'Stop and contact us before creating extra accounts. Region mismatch at redemption is a known Office trap, and random new accounts usually make the paper trail worse, not better.',
      },
    ],
  },

  'office-2021-pro-plus': {
    lead: 'The last of the classic, pay-once Office releases people actually ask for by name. Seven apps: Word, Excel, PowerPoint, Outlook, OneNote, Publisher, Access. They go onto one Windows PC and stay there. No monthly bill. Be clear-eyed about the calendar, though: Microsoft support for Office 2021 ran to October 13, 2026. The software does not switch off after that date. Patches do. Plan around that date.',
    fit: [
      'XLOOKUP, dynamic arrays, LET. If your spreadsheets lean on those three functions, the 2019 release will simply refuse to cooperate.',
      'One work PC, documents kept local. Windows 10, Windows 11 and Server 2019 or newer all qualify, and a subscription would buy you nothing you actually use.',
      'Publisher for leaflets, Access for databases. Neither of them rented by the month.',
    ],
    skip: [
      'Cloud storage bundled in. Several people editing one file daily. Both point to a subscription, not this.',
      'Two or three PCs need Office. One key covers one PC. Stretching it ends in activation errors, and the 3-PC pack exists precisely for this.',
      'Contracts requiring supported software. Since October 13, 2026, this release no longer qualifies for that clause.',
    ],
    diff: [
      'Against Office 2019: newer Excel functions, Word dark mode and co-authoring touches, plus a support cutoff a year later. Same seven apps either way.',
      'Against Microsoft 365: the feature set is frozen at the 2021 level and there is no bundled cloud storage, but there is also no renewal date circled on your calendar.',
      'English edition, Windows only. Another interface language needed? Ask before ordering, not after.',
    ],
    activation:
      'Sign in to a Microsoft account, redeem the key into that account, then download and install from there. The account is the record of ownership. Use one you will still control in two years. Not a throwaway address. Throwaway addresses cause tears later. Region matters too. An account country that clashes with the key can block redemption. Buying across borders? Flag it to us first. Uninstall any trial Office before setup. Still refusing after that? A replacement key or a refund, inside 14 days.',
    faq: [
      {
        q: 'Do I pay again next year?',
        a: 'No. This is a perpetual license for one PC — pay once, keep using the 2021 apps. The trade-off is a frozen feature set and, after October 13, 2026, no further Microsoft patches.',
      },
      {
        q: 'Does Excel 2021 have XLOOKUP?',
        a: 'Yes. XLOOKUP, dynamic arrays and the LET function are all in this release, which is the practical dividing line between it and Office 2019 for spreadsheet-heavy work.',
      },
      {
        q: 'Will it run on Windows 11?',
        a: 'Yes. Windows 11, Windows 10 and Windows Server 2019 or newer are all fine, with 4 GB of memory and about 4 GB of free disk as the floor.',
      },
      {
        q: 'Can two people share this one key on two laptops?',
        a: 'No, and do not try. One key activates Office on one PC. A second laptop needs its own key, or look at the 3-PC pack if a third machine is coming.',
      },
      {
        q: 'Why does it ask for a Microsoft account?',
        a: 'Because redemption ties the license to that account. Installs and reinstalls sign in with the same account, so treat the login like the receipt — losing it is the fastest way to lose the license.',
      },
    ],
  },

  'bundle-win11-office-2021': {
    lead: 'Two keys in one order: Windows 11 Pro OEM for the operating system, Office 2021 Professional Plus for the documents. They activate separately and they bind differently, which is the part worth understanding before you pay. The Windows key ties itself to the motherboard. The Office key redeems into a Microsoft account. One machine, both sorted, no subscription after. That split matters most.',
    fit: [
      'Fresh build, clean reinstall. No activated Windows on the PC, and no Office worth keeping either.',
      'Motherboard staying put for years. Boring hardware plans suit OEM pricing perfectly.',
      'Full Office app list wanted. Publisher and Access included, on the same desk machine as Windows 11 Pro.',
    ],
    skip: [
      'A board swap or a whole new build is already pencilled in for this year. The OEM half of this bundle does not travel to the next motherboard.',
      'You only need one half. If Windows is already activated, the standalone Office key is the honest buy, and the reverse holds too.',
      'Windows 11 hardware checks failed. No TPM 2.0 or an unsupported processor stops everything, Office included.',
    ],
    diff: [
      'Against the two singles: same licenses. One order, one delivery email, identical activation rules underneath.',
      'The two halves age differently. Windows 11 Pro keeps receiving updates; Office 2021 support ran to October 13, 2026, after which the apps run unpatched.',
      'Binding differs by half. Motherboard for Windows, Microsoft account for Office — that decides what survives a rebuild, and a dead board hurts far more than a dead drive.',
    ],
    activation:
      'Windows first, every time. Office second. Install Windows 11 Pro, enter the OEM key, and let it activate against the motherboard before you touch Office. Then redeem the Office key into a Microsoft account — watch the account country, since a region clash can block redemption — and install Word and the rest from that account. Keep both keys and the account login together in your records. Either key refusing to activate earns a swap or your money back within 14 days.',
    faq: [
      {
        q: 'Is it one key for both products?',
        a: 'No, two separate keys. One activates Windows 11 Pro, the other redeems Office 2021 Professional Plus into a Microsoft account, and each follows its own rules. Two keys, two rules.',
      },
      {
        q: 'Can the two keys go on different PCs?',
        a: 'Plan on one machine. This bundle is sold as a complete setup for a single PC, so do not buy it intending to split the halves across two desks.',
      },
      {
        q: 'What if I change the motherboard later?',
        a: 'Expect to buy Windows again. The OEM key binds to the original board, while the Office half, tied to your Microsoft account, is the part that survives hardware changes more gracefully. Boards are the weak point.',
      },
      {
        q: 'Does Office in this bundle need a subscription?',
        a: 'No. It is the perpetual 2021 release — Word, Excel, PowerPoint, Outlook, OneNote, Publisher and Access with no renewal bill, and no patches after October 13, 2026.',
      },
      {
        q: 'My PC still runs Windows 10. Is that a problem?',
        a: 'Only if the hardware misses Windows 11 requirements such as TPM 2.0 and a supported processor. Check that first; the Office half would run on Windows 10, the Windows half is the gatekeeper.',
      },
    ],
  },

  'office-2021-3pc': {
    lead: 'Three separate Office 2021 Professional Plus keys, not one key stretched across three machines. That distinction saves headaches: each PC gets its own key, its own redemption, its own record. Every seat gets the same seven apps — Word, Excel, PowerPoint, Outlook, OneNote, Publisher, Access — and nobody gets a subscription renewal. Microsoft support for the 2021 release ran to October 13, 2026. Count your desks first.',
    fit: [
      'Three desks, all Windows. Files move by email or shared folder, nothing fancier.',
      'Three household machines, three real installs. Study PC, laptop and spare each get proper Office rather than a browser tab.',
      'Simple asset list kept. Each machine licensed on its own line, untangled from the others.',
    ],
    skip: [
      'More than three PCs, or a fourth arriving soon. Three is the ceiling here. No admin console exists to shuffle seats around later.',
      'Macs in the fleet. These keys cover Windows PCs only, and Access and Publisher never existed on the Mac side.',
      'Central control wanted here. Pushing updates, revoking a leaver, managing storage — retail-style keys give you none of that, a subscription does.',
    ],
    diff: [
      'Against the single listing: identical software. Three keys, one order; convenience is the saving, not a different edition.',
      'Against Microsoft 365: no renewals. No per-user accounts to administer either, but features stay at the 2021 level and patches stopped after October 13, 2026.',
      'Each seat stays independent. One machine can be rebuilt or retired without disturbing the other two.',
    ],
    activation:
      'Redeem one key per PC into a Microsoft account, and write down which key went to which machine before you start — future you will be grateful. Good labels prevent bad mornings. Separate accounts per PC keep the records clean; piling all three into one account invites confusion at reinstall time. Mind the account country on each redemption, since a region mismatch can block a key, and remove trial Office installs first. Check countries before clicking redeem. If any one key will not activate, we replace that key or refund you within 14 days.',
    faq: [
      {
        q: 'Is this one key that activates three times?',
        a: 'No. You receive three separate keys, one per PC, each redeemed into a Microsoft account. That is what keeps the seats independent. Three keys, three records.',
      },
      {
        q: 'Can all three keys sit in one Microsoft account?',
        a: 'Separate accounts are cleaner. One account holding three similar licenses makes reinstalls guesswork, so give each PC its own account and keep a note of which is which.',
      },
      {
        q: 'What if a fourth PC joins later?',
        a: 'Buy one more single key. This pack covers exactly three machines and does not stretch, whatever the activation screen seems to allow on a given day.',
      },
      {
        q: 'Do all three PCs get Access and Publisher?',
        a: 'Yes. Every seat is Professional Plus, so Access and Publisher are on all three, alongside Word, Excel, PowerPoint, Outlook and OneNote. Same edition, every seat.',
      },
      {
        q: 'One key fails. Are the other two affected?',
        a: 'No. The keys are independent, so a problem with one seat leaves the other two activated and working while we sort the faulty key out.',
      },
    ],
  },

  'windows-11-pro-5pc': {
    lead: 'Five Windows 11 Pro OEM keys in a single order, aimed at the refresh round where five machines get rebuilt in one weekend. Each key activates one PC and binds to its motherboard, so the arithmetic is simple and the limit is real: five boards, five keys. Pro brings BitLocker, Remote Desktop host, Hyper-V and Group Policy along for the ride. Count boards before ordering.',
    fit: [
      'Five PCs being rebuilt. Small team, workshop or classroom, motherboards staying for years.',
      'Pro features actually needed. BitLocker encryption, Remote Desktop access, policy settings pushed by hand.',
      'One order, five labelled keys. No chasing five separate emails through an inbox.',
    ],
    skip: [
      'Hardware churn. If boards get swapped, machines get parted out or PCs get resold with the OS, OEM binding will bite on every one of those events.',
      'Virtual machines, cloud instances. Physical PCs only here; virtual licensing is a different conversation entirely.',
      'Home users, no Pro needs. Five keys is overbuying for one family laptop.',
    ],
    diff: [
      'Against the single OEM listing: same license type, five keys at once. Nothing converts into a transferable license just because you bought in bulk.',
      'Against Retail keys: Retail can move to a replacement PC; these cannot. That flexibility is the whole price gap, so decide which risk you actually carry.',
      'Against Windows 11 Home: Pro adds BitLocker, Remote Desktop host, Hyper-V and Group Policy. If none of those ring a bell, Home was probably enough.',
    ],
    activation:
      'Install Windows 11 Pro — the edition must match, a Pro key will not activate a Home install left as-is — then enter one key per machine and let each activate against its motherboard. Check TPM 2.0 and Secure Boot in firmware first; older boards fail Windows 11 setup before licensing even enters the picture. Label each key with the PC it went into. Tape and a marker suffice. A key that will not activate on its assigned machine is replaced or refunded inside 14 days.',
    faq: [
      {
        q: 'Is it one key with five activations?',
        a: 'No. Five separate OEM keys arrive in the order, one for each PC, and each binds to the motherboard it first activates on. Label them on arrival.',
      },
      {
        q: 'A motherboard dies next year. What then?',
        a: 'That PC needs a new key. OEM licenses stay with the original board, which is the standing trade-off for the lower price against Retail.',
      },
      {
        q: 'Can these upgrade Windows 10 machines?',
        a: 'Yes, if the hardware qualifies. TPM 2.0, Secure Boot capable firmware and a supported processor are required; back up first, then upgrade or clean-install Pro and enter the key.',
      },
      {
        q: 'A PC has Windows 11 Home on it. Does the key work?',
        a: 'Yes, entering a Pro key upgrades the edition to Pro. Let it finish and restart before judging the result; edition upgrades look stuck halfway more often than they are.',
      },
      {
        q: 'Do we get a management console for the five PCs?',
        a: 'No console, no dashboard. These are individual OEM keys, with no way to pull a license back from a machine that leaves.',
      },
    ],
  },
};
