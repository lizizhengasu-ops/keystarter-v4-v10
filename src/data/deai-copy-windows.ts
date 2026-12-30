// Per-SKU product copy (de-AI batch 1, Windows group, 2026-12-30).
// License facts follow products.ts specs: the "-official" listings are
// "Microsoft Direct OEM" and the plain listings are "OEM". Neither is
// described here as retail or transferable; where transfer rights matter,
// the copy tells the buyer to ask before ordering instead of promising.
export interface DeaiCopy {
  lead: string;
  fit: string[];
  skip: string[];
  diff: string | string[];
  activation: string | string[];
  faq: { q: string; a: string }[];
}

export const DEAI_COPY_WINDOWS: Record<string, DeaiCopy> = {
  "windows-11-pro-official": {
    lead: "One PC. One motherboard. This direct-order OEM key activates Windows 11 Pro on a single machine and stays bound to that board, so a board swap later means buying again. Your order email carries the key plus the Microsoft order screenshot for your records.",
    fit: [
      "A workstation you built or bought to keep for years, where the board is not on the upgrade list.",
      "You need BitLocker, Remote Desktop hosting, Hyper-V or Group Policy — the tools Home leaves out.",
      "Your asset file needs paperwork: the order screenshot goes in with the invoice, not in a drawer of loose keys.",
    ],
    skip: [
      "A rebuild is already planned. New board, new key — that is the OEM bargain, stated plainly.",
      "You want to sell the PC and carry Windows to its replacement. Ask us about transfer rights before ordering; do not assume them.",
      "Nobody will ever remote into this machine or encrypt its drive. Home then does the same daily work for less.",
    ],
    diff: "Against the plain Windows 11 Pro OEM listing, the edition on the PC is identical — same Pro feature set, same board binding. What changes is provenance: this tier is fulfilled as a direct Microsoft order with a screenshot of that order, while the cheaper listing is an OEM key delivered by email without that paperwork. Pay the difference for documentation, not for extra Windows. Paperwork, not features. Against Home, the gap is tooling: drive encryption you control, inbound Remote Desktop, virtual machines and policy settings.",
    activation: "Check the edition first. A Pro key entered into a Home install upgrades it in place and keeps files and apps; entered into an Enterprise install it simply fails. Use Settings, then System, then Activation, then Change product key, and stay online while Windows talks to the activation servers. If activation stalls after a hardware change, note the exact error code before contacting us — the code separates a board-binding refusal from a typing mistake.",
    faq: [
      { q: "Does the screenshot change what the key can do?", a: "No. It documents where the order came from. Activation, updates and the Pro tools behave exactly as they do with the plain OEM listing." },
      { q: "Can I reinstall Windows on this same PC?", a: "Yes, on the same motherboard. Reinstalls and drive swaps are fine; the board is the part the license is tied to." },
      { q: "What happens if the motherboard dies under warranty?", a: "A like-for-like warranty board sometimes reactivates, sometimes not. Send us the error code and the repair paperwork and we will tell you where you stand before you buy anything else." },
      { q: "Will this activate a PC that shipped with Home?", a: "Yes. Entering the Pro key upgrades that install to Pro in place. Your documents and installed programs stay where they are." },
      { q: "Do I need a Microsoft account to use Pro?", a: "Setup pushes you toward one, but Pro still allows a local account path during installation on most builds. Activation itself needs an internet connection, not an account." },
    ],
  },
  "windows-10-pro-official": {
    lead: "Read this first: Windows 10 support ended on October 14, 2025. This direct-order OEM key still activates Windows 10 Pro on one PC, bound to its motherboard, with the Microsoft order screenshot in your delivery email — buy it for compatibility, not for a future. Compatibility only.",
    fit: [
      "A machine tied to a legacy application, instrument or driver that has never been certified on Windows 11.",
      "The PC must stay on a domain, keep BitLocker on, or accept Remote Desktop sessions while it lives out its service.",
      "Procurement wants an order record attached to the license, because this box will be audited before it is retired.",
    ],
    skip: [
      "This would be your main internet-facing computer for the next three years. That job now belongs to Windows 11.",
      "You have no ESU plan and no migration date. An unpatched Pro install is still an unpatched install.",
      "The hardware actually meets Windows 11 requirements and nothing pins you to 10. Then this listing solves a problem you do not have.",
    ],
    diff: "Versus the plain Windows 10 Pro OEM key, Windows itself does not change at all. The difference sits in the envelope: direct-order fulfilment and a screenshot of the Microsoft order, against email-only delivery. Versus Windows 11 Pro, you trade current security servicing for compatibility with whatever keeps this machine on 10 — and that trade only makes sense with an ESU enrollment or a retirement date attached to it.",
    activation: "On Windows 10 the path is Settings, Update & Security, Activation, Change product key. Edition mismatch is the usual failure here: a Pro key cannot activate an Enterprise or Education install, and no amount of retyping fixes that. If the PC is isolated from the internet for operational reasons, tell us before ordering — activation expects to reach Microsoft's servers at least once.",
    faq: [
      { q: "Is Windows 10 Pro still getting security updates?", a: "Not on the normal channel; support ended October 14, 2025. Consumer ESU enrollment extends security updates to October 12, 2027, and that enrollment is separate from this key." },
      { q: "Why buy the direct-order tier for an old OS?", a: "Paperwork. If the machine sits in a regulated or audited environment, the order screenshot gives your records a source document the plain listing does not." },
      { q: "Can this key move to a replacement PC later?", a: "Treat it as board-bound OEM. If moving the license matters to your plan, ask us before checkout rather than after the old board is scrapped." },
      { q: "Will it upgrade a Windows 10 Home install?", a: "Yes, in place, keeping files and programs. The result is Pro on the same hardware — with the same end-of-support date." },
      { q: "What if the PC cannot run Windows 11 at all?", a: "Then this key plus ESU, or this key on a network you control tightly, is the honest bridge. Budget for the eventual replacement while the bridge holds." },
    ],
  },
  "windows-11-home-official": {
    lead: "For the family PC, the school laptop, the machine nobody administers. This direct-order OEM key activates Windows 11 Home on one computer, tied to its motherboard, and the delivery email includes the Microsoft order screenshot alongside the key.",
    fit: [
      "Browsing, documents, streaming and games on a PC that will keep its current board for years.",
      "You want an order record in the email thread, because this purchase goes through expenses or a household budget review.",
      "Nobody needs to connect into this PC from elsewhere, and nobody is setting encryption policy on it.",
    ],
    skip: [
      "You plan to host Remote Desktop sessions or manage BitLocker yourself. Home does not include those; look at Pro.",
      "A new motherboard is coming soon. OEM binding makes that an expensive sequence: board first, then another key.",
      "The PC must join a work domain or follow company policy. That is Pro territory, full stop.",
    ],
    diff: "The plain Windows 11 Home OEM listing activates the same Home edition with the same board binding; it arrives as a key by email and nothing more. This tier adds direct-order fulfilment and the order screenshot. Against Pro, Home gives up BitLocker management, Remote Desktop hosting, Hyper-V and Group Policy — features most households never open, which is exactly why they should not pay for them.",
    activation: "Windows 11 Home setup expects an internet connection and a Microsoft account on most consumer builds, so activate after setup rather than fighting it mid-install: Settings, System, Activation, Change product key. If the PC already runs Pro, this Home key will not downgrade it — activation will refuse, and the fix is a Pro key or a clean Home install, not a second attempt. Edition first, key second.",
    faq: [
      { q: "Is Home enough for gaming?", a: "For nearly every game, yes. DirectX 12 and the gaming stack are the same; Pro's extras are management tools, not frame rates." },
      { q: "What does the order screenshot actually prove?", a: "That the key came through a direct Microsoft order. It is a record for your files; it does not add features or change the OEM binding." },
      { q: "Can I move this license when we replace the PC?", a: "Plan on no. OEM keys stay with the first motherboard, so if carrying Windows to the next family PC matters, ask us about options before buying." },
      { q: "Does Home encrypt the drive?", a: "Many Home PCs ship with device encryption switched on by the manufacturer, but you do not get BitLocker's controls or recovery management. If you need those controls, that is a Pro feature." },
      { q: "How many computers does one key cover?", a: "One. A second PC needs a second key, even in the same house and even if the first PC is switched off." },
    ],
  },
  "windows-10-home-official": {
    lead: "The cautious version of this purchase: Windows 10 support ended October 14, 2025, and this direct-order OEM key does not change that date. It activates Windows 10 Home on one older PC, bound to its motherboard, with the Microsoft order screenshot in your email.",
    fit: [
      "An older household laptop that cannot run Windows 11 but still handles mail, documents and light browsing.",
      "You are legalising an existing install and want the order documented, not just a key in an inbox.",
      "The machine's remaining job is small and known — a spare, a workshop PC, a relative's email computer.",
    ],
    skip: [
      "Online banking and shopping on a daily driver with no ESU enrollment. That combination is where old Windows hurts people.",
      "You expect years of updates. There are none coming on the normal channel; ESU to October 12, 2027 is a separate enrollment.",
      "The PC meets Windows 11 requirements. Spending on 10 then buys you a shorter runway for no reason.",
    ],
    diff: "Compared with the plain Windows 10 Home OEM listing, the installed system is identical and equally board-bound; this tier differs only in fulfilment — direct Microsoft order, screenshot included. Compared with Windows 11 Home, you keep the familiar interface and older hardware support, and you give up current servicing. That is a compatibility purchase. Price it in your head as one. No exceptions.",
    activation: "Activate through Settings, Update & Security, Activation, Change product key, while the PC is online. Watch the edition: this key activates Home only, so a PC running Pro or an old Enterprise image will reject it. After activation, check Windows Update once — a machine that has sat unused may need its final updates and an ESU decision before it goes back into daily service.",
    faq: [
      { q: "Will this make an old PC safe to use again?", a: "It makes it activated, not current. Safety depends on ESU enrollment, a patched browser and how the PC is used; the key alone settles none of that." },
      { q: "Why the direct-order tier for a retired OS?", a: "Records. Some buyers need to show where a license came from — for a family budget, a small office file, a refurbished machine being handed over." },
      { q: "Can the key follow us to a newer laptop?", a: "Assume not; OEM binding ties it to this motherboard. Ask before ordering if transfer rights are part of your plan." },
      { q: "Does it work on a PC with no internet?", a: "Activation needs to reach Microsoft's servers. A permanently offline machine is a poor match for this listing — talk to us first." },
      { q: "What if the PC already has Windows 10 Home activated?", a: "Then you probably do not need this at all. Check Settings, Update & Security, Activation before spending anything." },
    ],
  },
  "windows-11-pro": {
    lead: "The self-builder's version. This OEM key activates Windows 11 Pro on one PC and binds to its motherboard at first activation, delivered by email without order paperwork — the right trade when the board is staying and the tools are the point.",
    fit: [
      "You assembled the machine, you know its board, and it is not being replaced this year or next.",
      "BitLocker on the system drive, Remote Desktop into the box, a Hyper-V lab, Sandbox for sketchy installers.",
      "You would rather spend the difference on RAM or storage than on documentation nobody will file.",
    ],
    skip: [
      "Board upgrades are your hobby. Every swap risks a fresh key, and that arithmetic eats the saving fast.",
      "Your employer or client audits license provenance. The direct-order tier exists for exactly that conversation.",
      "It is a single-purpose home PC with no inbound connections. Home covers that life without the Pro premium.",
    ],
    diff: "Same Pro edition as the direct-order listing, same one-PC board binding, same updates. Missing here: the Microsoft order screenshot and the paper trail that comes with it. That is the whole difference, and for a personal build it is usually a difference worth pocketing. Against Home, Pro adds the encryption, remote-access and virtualisation layer — buy it for those, not for the badge. Tools, not paperwork.",
    activation: "Fresh install or upgrade, the entry point is Settings, System, Activation, Change product key. Upgrading from Home keeps everything in place; a clean install should use Microsoft's own installation media so the edition you install matches the key you bought. Activate before you start swapping hardware around — get the license settled on the final board first, then tinker with everything else.",
    faq: [
      { q: "What do I give up versus the direct-order listing?", a: "Documentation. No order screenshot, no direct-order record. The activated Windows on your screen is the same Pro." },
      { q: "I change GPUs and drives often. Problem?", a: "Usually not. Drives and graphics cards rarely disturb activation; the motherboard is the component OEM binding cares about." },
      { q: "Can I run virtual machines with this?", a: "Yes — Hyper-V and Windows Sandbox are part of Pro. Each Windows VM still needs its own license if it runs a separate Windows install." },
      { q: "Does the key work for a clean install?", a: "Yes, provided the media installs Pro. Install Home by mistake and the Pro key can still upgrade it in place afterwards." },
      { q: "Is a Microsoft account required?", a: "Pro setup still offers a local-account route on most builds. Activation needs internet access; it does not need your account." },
    ],
  },
  "windows-10-pro": {
    lead: "For the PC that must stay on Windows 10: a control machine, a legacy-app box, hardware Windows 11 refuses. This OEM key activates Windows 10 Pro on one computer, bound to its motherboard — and support for Windows 10 ended October 14, 2025, so pair it with a plan.",
    fit: [
      "A specific application, dongle or driver keeps this machine on 10, and replacing that stack costs more than the PC.",
      "You still need domain join, Group Policy or BitLocker on that box while it finishes its service life.",
      "The network around it is controlled, and ESU enrollment or a migration date is already on the calendar.",
    ],
    skip: [
      "It is your everyday machine on the open internet with no ESU. Pro features do not patch an end-of-support OS.",
      "Nothing actually pins you to 10 — you just prefer it. Preference is not worth the servicing cliff.",
      "You need license paperwork for an audit. That is the direct-order listing, not this email-delivered key.",
    ],
    diff: "Against the direct-order Windows 10 Pro tier, the system you end up running is identical; you are declining the order screenshot and its paper trail. Against Windows 11 Pro, you keep compatibility and lose current security servicing — consumer ESU runs to October 12, 2027 if you enroll, which turns this from a dead end into a dated bridge. Bridges need a far bank: know what replaces this PC. Plan the exit.",
    activation: "Settings, Update & Security, Activation, then Change product key. The classic failure on older fleets is edition drift — a machine imaged with Enterprise years ago will reject a Pro key every time, correctly. Check the installed edition in Settings, System, About before you start, and activate while the PC can still reach the internet, even if its working life is mostly offline.",
    faq: [
      { q: "Does activating Pro restart security updates?", a: "No. Activation and servicing are separate; updates ended October 14, 2025 unless the PC is enrolled in ESU." },
      { q: "What is ESU, in one breath?", a: "Extended Security Updates: a paid enrollment that keeps security patches coming after support ends, for consumers until October 12, 2027. It is not included with this key." },
      { q: "Will this join our domain?", a: "Yes, domain join and Group Policy are Pro features and they work as they always did. The domain cannot fix the patch calendar, though." },
      { q: "Can I upgrade this PC to Windows 11 later with the same key?", a: "Do not count on it. This key licenses Windows 10 Pro on this board; a later move to 11 is a separate licensing question — ask us when you get there." },
      { q: "The PC runs a machine tool and never goes online. Fine?", a: "Activation still needs one online conversation with Microsoft's servers. If that is impossible in your setup, contact us before ordering." },
    ],
  },
  "windows-11-home": {
    lead: "Windows 11 for a PC that just needs to be a PC. This OEM key activates the Home edition on one computer and ties itself to that motherboard; delivery is by email, with no order screenshot and no management tools you would never open.",
    fit: [
      "A gaming rig, study laptop or household desktop that keeps its board and minds its own business.",
      "You want the current Windows, current updates, and none of the Pro administration layer.",
      "The budget difference is better spent on the machine itself — storage, memory, a quieter cooler.",
    ],
    skip: [
      "You need to remote into this PC from work or encrypt drives under your own BitLocker policy. That is Pro.",
      "A motherboard upgrade is already in the cart. Activate after the swap, with a key bought for the new board.",
      "This PC joins a company domain or follows IT policy. Home cannot, and no setting changes that.",
    ],
    diff: "Versus the direct-order Home tier: identical edition, identical board binding, minus the Microsoft order screenshot. Versus Pro: you lose BitLocker management, Remote Desktop hosting, Hyper-V, Sandbox and Group Policy, and keep everything a household actually touches — the same Start, the same gaming stack, the same update channel. If that lost list reads like someone else's job, Home is the honest buy. That is enough.",
    activation: "Finish setup first — Home expects internet and a Microsoft account during installation on most builds — then enter the key under Settings, System, Activation, Change product key. One trap: a PC that previously ran Pro may reinstall Pro automatically from its old digital license. If the edition on screen says Pro, this Home key will be refused until Home is installed.",
    faq: [
      { q: "Can I upgrade to Pro later if I need it?", a: "Yes. A Pro key entered on this install upgrades it in place. Buying Home now does not lock the door." },
      { q: "Is Home missing anything for games or streaming?", a: "No. The graphics and media stack matches Pro; the missing pieces are administration tools, not entertainment ones." },
      { q: "What happens when I replace the motherboard?", a: "Expect to need a new key. That binding is the OEM deal, and it is why this listing costs what it costs." },
      { q: "Do I get updates like everyone else?", a: "Yes. Home receives the same security and feature updates through Windows Update; edition does not change the servicing channel." },
      { q: "One key, two laptops in the house?", a: "No. Each computer needs its own key, even if one of them mostly sits in a drawer." },
    ],
  },
  "windows-10-home": {
    lead: "A legal Windows 10 Home for an older PC — nothing more promised than that. This OEM key activates one computer, bound to its motherboard, and Windows 10 support ended October 14, 2025. Buy it knowing the date, not despite it.",
    fit: [
      "A spare or hand-me-down PC whose jobs are email, documents and the occasional web page.",
      "Hardware that Windows 11 will not take, still sound enough for light duty around the house.",
      "You are tidying an unactivated install and want it properly licensed for its remaining life.",
    ],
    skip: [
      "This is the machine your banking and shopping happen on, with no ESU enrollment. Retire it or enroll it first.",
      "You are hoping activation brings back updates. It does not; servicing ended, ESU aside.",
      "The PC can run Windows 11. Then a Home key for 11 buys you years this listing cannot.",
    ],
    diff: "The direct-order Windows 10 Home tier adds a Microsoft order screenshot and nothing to the operating system; this listing skips the paperwork. Against Windows 11 Home, the trade is stark: familiar interface and forgiving hardware demands on one side, ended servicing on the other, with consumer ESU to October 12, 2027 as the only patch bridge. Choose this for a defined, shrinking role — not as a main computer's future. Know the date.",
    activation: "Go to Settings, Update & Security, Activation, Change product key, with the PC online. Confirm the installed edition says Home before you begin; Pro and Enterprise installs reject this key outright. Once activated, run Windows Update to collect whatever final patches are waiting, then decide on ESU while the machine is in front of you rather than someday.",
    faq: [
      { q: "Is it still worth activating Windows 10 at all?", a: "For a defined light-duty role, yes — an activated, ESU-enrolled or carefully used PC beats a nagging unactivated one. For a main machine, put the money toward Windows 11 hardware." },
      { q: "What does ESU cost and is it included?", a: "It is a separate Microsoft enrollment, not part of this key, and its terms are Microsoft's to set. Check eligibility on the PC itself before relying on it." },
      { q: "Can I reinstall later on the same PC?", a: "Yes, same motherboard, as often as the hardware lasts. A new board is where OEM binding draws its line." },
      { q: "Will old programs run better on 10 than 11?", a: "Some really do — old drivers and peripherals are the usual reason. That compatibility is the one strong argument for this listing." },
      { q: "What if the PC has no internet connection?", a: "Activation needs to reach Microsoft's servers at least once. A permanently offline PC should not be bought for here without talking to us first." },
    ],
  },
};
