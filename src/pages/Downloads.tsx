// Downloads rewritten 2026-12-30: real Microsoft installer guidance.
// Installers are free and separate from the licence key.
const ITEMS: Array<{ title: string; body: string; href: string; cta: string }> = [
  {
    title: "Windows 11 installer",
    body: "Microsoft's page offers the Installation Assistant, a media creation tool for USB, and a direct ISO. Pick the edition that matches your key. A Pro key will not activate a Home install. Changing edition afterwards means reinstalling, or buying an edition upgrade key.",
    href: "https://www.microsoft.com/software-download/windows11",
    cta: "Microsoft Windows 11 download",
  },
  {
    title: "Windows 10 installer",
    body: "Same choice of assistant, media tool or ISO. Keeping the machine? Check Microsoft's support dates for the edition before installing Windows 10 on it. The key activates the system. It does not extend Microsoft's servicing calendar.",
    href: "https://www.microsoft.com/software-download/windows10",
    cta: "Microsoft Windows 10 download",
  },
  {
    title: "Office 2019 / 2021 setup",
    body: "Perpetual Office keys are redeemed through Microsoft's setup page, installed from there, and tied to a Microsoft account in the process. A 2019 key activates Office 2019 and a 2021 key activates Office 2021; they are not interchangeable. Uninstall trial or subscription Office first. Skip that step and the wrong product keeps opening.",
    href: "https://setup.office.com/",
    cta: "Microsoft Office setup",
  },
  {
    title: "Server and SQL evaluation media",
    body: "Microsoft's Evaluation Center hosts trial media for Windows Server and SQL Server. Evaluation media is for testing. It carries its own time limit, it is not a licence, and converting an evaluation install is not always possible. For IoT and Server sticker products, confirm the exact image with us before deployment.",
    href: "https://www.microsoft.com/evalcenter/",
    cta: "Microsoft Evaluation Center",
  },
];

export default function DownloadsPage() {
  return (
    <div className="bg-[#f6f7f9] text-[#0f1115] antialiased px-6 py-14 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <span className="eyebrow" style={{ fontFamily: "var(--ks-mono, monospace)", fontSize: 11, letterSpacing: ".14em", textTransform: "uppercase", color: "#1E3A5F", fontWeight: 600 }}>Installers</span>
        <h1 className="text-4xl font-bold mt-2 mb-2" style={{ letterSpacing: "-.02em" }}>Downloads &amp; delivery</h1>
        <p className="text-[#5b6270] mb-4">The installer is free. The key is the product. Download from Microsoft directly. Match the edition to your key. Never use a file-sharing site, whatever a search result promises you.</p>
        <p className="text-[#5b6270] mb-10">Keys are emailed after payment, usually within 10 minutes. IoT Enterprise and Server/SQL sticker products ship physically, and timing for those is confirmed by email before anything leaves. Keep the delivery email — it records what was supplied.</p>

        <div className="border-t-2 border-[#201D18]">
          {ITEMS.map(function (item) {
            return (
              <div key={item.title} className="py-6 border-b border-[#DEDEDA] grid sm:grid-cols-[240px_1fr] gap-3 sm:gap-8">
                <h2 className="font-bold text-lg mb-2">{item.title}<span className="block text-[13px] font-semibold text-[#655E54] mt-1">Source: Microsoft, direct</span></h2>
                <div><p className="text-sm text-[#5b6270] mb-4 leading-relaxed">{item.body}</p>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#1E3A5F] hover:underline">{item.cta} &rarr;</a></div>
              </div>
            );
          })}
        </div>

        <div className="border-t-2 border-[#201D18] py-6 mt-8">
          <h2 className="font-bold text-lg mb-2">Before you enter the key</h2>
          <ul className="text-sm text-[#5b6270] leading-relaxed list-disc pl-5 space-y-1.5">
            <li>Confirm the installed edition first (Settings &gt; System &gt; About on Windows). Edition mismatch is the most common activation failure we see.</li>
            <li>OEM Windows keys bind to the motherboard at first activation. Activate on the board you intend to keep.</li>
            <li>Activation rejected the key? Type it by hand. Pasting from a forwarded email drags in stray spaces and look-alike characters, and those cause quiet failures.</li>
            <li>Still stuck? Send the error code and a screenshot via <a href="/support" className="text-[#1E3A5F] hover:underline">support</a>. The code decides the fix.</li>
          </ul>
        </div>

        <div className="border-t-2 border-[#201D18] py-6 mt-8">
          <h2 className="font-bold text-lg mb-2">Media, language and architecture</h2>
          <p className="text-sm text-[#5b6270] leading-relaxed mb-3">A USB stick made by Microsoft's media tool beats an ISO of unknown origin every time. Choose the language the machine's users actually read. Display language and keyboard layout are separate choices. Confuse them and you get a desktop nobody can type a password into. Architecture matters too: these keys are for 64-bit Windows on x86 hardware unless the product page says otherwise, and an ARM device is a different conversation entirely.</p>
          <p className="text-sm text-[#5b6270] leading-relaxed">For IoT Enterprise and server stickers, the image must match the edition on the label — LTSC year, tier baseline, Standard versus Datacenter. A consumer download will not accept those keys, and evaluation media carries its own clock. Confirm the exact image with us before a fleet image is frozen; rebuilding twenty terminals because the first one used the wrong media is a rite of passage nobody needs twice.</p>
        </div>

        <p className="text-xs text-[#5b6270] mt-10">External links point to Microsoft. KeyStarter does not host Microsoft installers, and it cannot change what those pages offer or when they change it.</p>
      </div>
    </div>
  );
}
