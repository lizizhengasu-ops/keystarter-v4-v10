// v6.1.23f
declare const __BUILD_TIME__: string;
import { BrowserRouter, Routes, Route, Link, useLocation, Navigate } from "react-router-dom";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import SearchOverlay from "./SearchOverlay";
import WooCartFlyout from "./components/WooCartFlyout";
import SeoManager from "./components/SeoManager";
import { CartProvider, useCart } from "./data/CartContext";
// Home/CategoryLanding lazy (2026-12-31 JS split): eager imports pulled
// Home + blog-articles (~88KB) into the index chunk for every route.
// inline-css.mjs preloads these chunks on "/" and "/product-category/".
const HomePage = lazy(() => import("./pages/Home"));
const CategoryLandingPage = lazy(() => import("./pages/CategoryLanding"));
const StorePage = lazy(() => import("./pages/Store"));
const ProductPage = lazy(() => import("./pages/Product"));
const SupportPage = lazy(() => import("./pages/Support"));
const B2bPage = lazy(() => import("./pages/B2b"));
const ResellersPage = lazy(() => import("./pages/Resellers"));
const BlogPage = lazy(() => import("./pages/Blog"));
const BlogArticlePage = lazy(() => import("./pages/BlogArticle"));
import AnimInit from "./animations";
import NavDrawer from "./NavDrawer";
import WhatsAppButton from "./components/WhatsAppButton";
const NotFound = lazy(() => import("./pages/NotFound"));
const FaqPage = lazy(() => import("./pages/Faq"));
const BlackFridayPage = lazy(() => import("./pages/BlackFriday"));
const DealsPage = lazy(() => import("./pages/Deals"));
const ContactPage = lazy(() => import("./pages/Contact"));
// B1785212195_1743202026
const AccountPage = lazy(() => import("./pages/Account"));
const AboutPage = lazy(() => import("./pages/About"));
const ChangelogPage = lazy(() => import("./pages/Changelog"));
const CartPage = lazy(() => import("./pages/Cart"));
const PrivacyPage = lazy(() => import("./pages/Privacy"));
const TermsPage = lazy(() => import("./pages/Terms"));
const RefundPage = lazy(() => import("./pages/Refund"));
const DisclaimerPage = lazy(() => import("./pages/Disclaimer"));
const LicensingPage = lazy(() => import("./pages/Licensing"));
const CookiesPage = lazy(() => import("./pages/Cookies"));
const LinksPage = lazy(() => import("./pages/Links"));
const DownloadsPage = lazy(() => import("./pages/Downloads"));
const ToolsHubPage = lazy(() => import("./pages/Tools").then(m => ({ default: m.ToolsHubPage })));
const ErrorCodeLookupPage = lazy(() => import("./pages/Tools").then(m => ({ default: m.ErrorCodeLookupPage })));
const LicenseChooserPage = lazy(() => import("./pages/Tools").then(m => ({ default: m.LicenseChooserPage })));
const EsuCheckerPage = lazy(() => import("./pages/Tools").then(m => ({ default: m.EsuCheckerPage })));
const RulesPage = lazy(() => import("./pages/Rules"));
const B2bHowItWorksPage = lazy(() => import("./pages/B2bHowItWorks"));
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslation } from "react-i18next";
import { pushEvent } from "./tracking";
import { initScrollDamping, initCursorFollow, resetScrollDamping } from "./motion";
import { SITE, api } from "./site-config";

const KS_TERMINAL = SITE.design === "terminal";
const TerminalHomePage = lazy(() => import("./theme/terminal/TerminalHome"));
const TerminalStorePage = lazy(() => import("./theme/terminal/TerminalStore"));
const TerminalProductPage = lazy(() => import("./theme/terminal/TerminalProduct"));
const TerminalAboutPage = lazy(() => import("./theme/terminal/TerminalAbout"));
const TerminalSupportPage = lazy(() => import("./theme/terminal/TerminalSupportContact").then(m => ({ default: m.TerminalSupport })));
const TerminalContactPage = lazy(() => import("./theme/terminal/TerminalSupportContact").then(m => ({ default: m.TerminalContact })));
const TerminalB2bPage = lazy(() => import("./theme/terminal/TerminalB2bBlog").then(m => ({ default: m.TerminalB2b })));
const TerminalBlogPage = lazy(() => import("./theme/terminal/TerminalB2bBlog").then(m => ({ default: m.TerminalBlog })));
const TerminalFaqPage = lazy(() => import("./theme/terminal/TerminalPages").then(m => ({ default: m.TerminalFaq })));
const TerminalLinksPage = lazy(() => import("./theme/terminal/TerminalPages").then(m => ({ default: m.TerminalLinks })));
const TerminalChangelogPage = lazy(() => import("./theme/terminal/TerminalPages").then(m => ({ default: m.TerminalChangelog })));
const TerminalHeader = lazy(() => import("./theme/terminal/TerminalChrome").then(m => ({ default: m.TerminalHeader })));
const TerminalFooter = lazy(() => import("./theme/terminal/TerminalChrome").then(m => ({ default: m.TerminalFooter })));

function KeyStarterLogo() {
  return (
    <svg className="w-6 h-6 shrink-0" viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <circle cx="50" cy="50" r="40" stroke="#1d1d1f" strokeWidth="3" />
      <ellipse cx="50" cy="50" rx="36" ry="14" stroke="#1E3A5F" strokeWidth="3" transform="rotate(-30 50 50)" className="anim-spin-cw" style={{ transformOrigin: "50px 50px" }} />
      <ellipse cx="50" cy="50" rx="36" ry="14" stroke="#1E3A5F" strokeWidth="3" transform="rotate(30 50 50)" className="anim-spin-ccw" style={{ transformOrigin: "50px 50px" }} />
      <circle cx="50" cy="50" r="5" fill="#1E3A5F" className="anim-pulse" />
    </svg>
  );
}


function Layout({ children }: { children: any }) {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const [navOpen, setNavOpen] = useState(false);
  const [newsMsg, setNewsMsg] = useState("");
  const { t } = useTranslation();
  const { cart, flushCart } = useCart();


  useEffect(() => {
    initScrollDamping();
    initCursorFollow();
  }, []);

  useEffect(() => {
    resetScrollDamping();
    window.scrollTo(0, 0);
    pushEvent("page_view", { page_path: location.pathname, page_title: document.title });
    setSearchOpen(false);
    setCartOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (e.key === "/" && !searchOpen && t && t.tagName !== "INPUT") { e.preventDefault(); setSearchOpen(true); }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [searchOpen]);

  useEffect(() => {
    /* R6: CSS scroll-timeline drives the progress bar where supported;
       this rAF fallback writes the transform directly (no setState
       re-render per scroll frame). */
    if (typeof CSS !== "undefined" && CSS.supports && CSS.supports("animation-timeline: scroll()")) return;
    let raf = 0;
    const h = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const d = document.documentElement;
        const max = d.scrollHeight - d.clientHeight;
        if (progressRef.current) progressRef.current.style.transform = "scaleX(" + (max > 0 ? d.scrollTop / max : 0) + ")";
      });
    };
    h();
    window.addEventListener("scroll", h, { passive: true });
    return () => { window.removeEventListener("scroll", h); if (raf) cancelAnimationFrame(raf); };
  }, []);

  useEffect(() => {
    if (!KS_TERMINAL) return;
    // Terminal design system (style.css + fonts + overrides) only ships to
    // skins that request it; the default design never downloads it.
    // NOTE: no data-theme switch — the mockup as shipped uses the light base
    // with dark console accents (.kst-terminal carries its own dark bg).
    import("./theme/terminal/style.css");
    import("./theme/terminal/overrides.css");
  }, []);

  return (
    <div className={"min-h-[1400px] flex flex-col antialiased" + (KS_TERMINAL ? "" : " bg-white text-[#1d1d1f]")} style={KS_TERMINAL ? undefined : undefined}>
      <span data-build={typeof __BUILD_TIME__ !== 'undefined' ? __BUILD_TIME__ : ''} style={{display:'none'}} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <WooCartFlyout open={cartOpen} onClose={() => setCartOpen(false)} />
      {!KS_TERMINAL && <NavDrawer open={navOpen} onClose={() => setNavOpen(false)} isHomepage={location.pathname === "/"} />}
      <a href="#main-content" className="ks-skip">Skip to content</a>
      <div ref={progressRef} aria-hidden="true" className="ks-progress fixed top-0 left-0 right-0 h-[2px] bg-[#0F6CBD] z-[9999]" />

      {KS_TERMINAL ? (
        <Suspense fallback={null}>
          <TerminalHeader onSearch={() => setSearchOpen(true)} onCart={() => { flushCart(); setCartOpen(true); }} cartCount={cart.items_count} />
        </Suspense>
      ) : (
      <nav className="ks-header fixed top-0 z-50 w-full h-16 bg-white border-b border-[#D5E0EC]">
        <div className="ks-container h-full flex items-center justify-between gap-1 sm:gap-4">
                    <button onClick={()=>setNavOpen(true)} className="md:hidden min-w-10 min-h-11 sm:min-w-11 flex items-center justify-center text-[#33475E] hover:text-[#0B5AA3] transition-colors" aria-label="Menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
<Link to="/" className="flex items-center space-x-2 rounded-lg px-2 -ml-2" aria-label={SITE.siteName + " Home"}>
            <KeyStarterLogo />
            <span className="text-base sm:text-[17px] font-bold tracking-tight text-[#1d1d1f] whitespace-nowrap">{t("brand.name")}</span>
            <span className="hidden lg:inline bg-[#E3EEF9] text-[#0B5AA3] text-[12.5px] font-bold px-2.5 py-1 rounded-full whitespace-nowrap">{t("brand.partner")}</span>
          </Link>
          <div className="hidden md:flex items-center gap-7 text-[15px] font-medium text-[#2B3A4F]">
            <div className="nav-item py-5">
              <Link to="/products" aria-current={location.pathname.startsWith("/products") ? "page" : undefined} className={"transition-colors hover:text-[#0B5AA3] " + (location.pathname.startsWith("/products") ? "ks-nav-active" : "")}>{t("nav.products", "Products")} <span aria-hidden="true" className="text-xs">▾</span></Link>
              <div className="nav-dropdown">
                <Link to="/product-category/windows" className="dropdown-link">Windows keys<small>Windows 11 / 10, Home and Pro</small></Link>
                <Link to="/product-category/office" className="dropdown-link">Office keys<small>Office 2021 / 2019, paid once per PC</small></Link>
                <Link to="/product-category/iot-enterprise" className="dropdown-link">IoT Enterprise<small>LTSC for fixed-purpose devices</small></Link>
                <Link to="/product-category/server-sql" className="dropdown-link">Server &amp; SQL<small>Server IoT and SQL Runtime</small></Link>
                <Link to="/products" className="dropdown-link">All products<small>Every licence we list, by task</small></Link>
                <a href="/compare/windows-11-pro-vs-home" className="dropdown-link">Compare editions<small>Pro vs Home, OEM vs Retail</small></a>
              </div>
            </div>
            <div className="nav-item py-5">
              <Link to="/b2b" aria-current={location.pathname.startsWith("/b2b") ? "page" : undefined} className={"transition-colors hover:text-[#0B5AA3] " + (location.pathname.startsWith("/b2b") ? "ks-nav-active" : "")}>{t("nav.for_business", "For Business")} <span aria-hidden="true" className="text-xs">▾</span></Link>
              <div className="nav-dropdown">
                <Link to="/b2b" className="dropdown-link">B2B volume quotes<small>From 5 keys, written quote</small></Link>
                <Link to="/resellers" className="dropdown-link">Resellers<small>For shops and integrators</small></Link>
                <Link to="/b2b/how-it-works" className="dropdown-link">How ordering works<small>Five steps, no commitment</small></Link>
                <Link to="/licensing" className="dropdown-link">Licensing<small>Types, binding and transfer rules</small></Link>
              </div>
            </div>
            <Link to="/tools" aria-current={location.pathname.startsWith("/tools") ? "page" : undefined} className={"transition-colors hover:text-[#0B5AA3] " + (location.pathname.startsWith("/tools") ? "ks-nav-active" : "")}>{t("nav.tools", "Tools")}</Link>
            <Link to="/blog" aria-current={location.pathname.startsWith("/blog") ? "page" : undefined} className={"transition-colors hover:text-[#0B5AA3] " + (location.pathname.startsWith("/blog") ? "ks-nav-active" : "")}>{t("nav.guides", "Guides")}</Link>
            <div className="nav-item py-5">
              <Link to="/support" aria-current={location.pathname.startsWith("/support") ? "page" : undefined} className={"transition-colors hover:text-[#0B5AA3] " + (location.pathname.startsWith("/support") ? "ks-nav-active" : "")}>{t("nav.support", "Support")} <span aria-hidden="true" className="text-xs">▾</span></Link>
              <div className="nav-dropdown">
                <Link to="/support" className="dropdown-link">Support<small>Activation help and order questions</small></Link>
                <Link to="/faq" className="dropdown-link">FAQ<small>Delivery, refunds, binding rules</small></Link>
                <Link to="/contact" className="dropdown-link">Contact<small>Email and WhatsApp</small></Link>
                <Link to="/blog/windows-activation-guides" className="dropdown-link">Activation guides<small>By error code and problem</small></Link>
                <Link to="/downloads" className="dropdown-link">Downloads<small>Installers and media</small></Link>
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-1 sm:space-x-3">
            <button onClick={()=>setSearchOpen(true)} className="min-w-10 min-h-11 sm:min-w-11 flex items-center justify-center text-[#33475E] hover:text-[#0B5AA3] transition-colors" aria-label="Search">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </button>
          <span className="hidden sm:inline-flex"><LanguageSwitcher /></span>
              <a href="/my-account/" className="min-w-10 min-h-11 sm:min-w-11 flex items-center justify-center text-[#33475E] hover:text-[#0B5AA3] transition-colors" aria-label={t("nav.account")}>
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </a>
            <button onClick={() => { flushCart(); setCartOpen(true); }} className="relative min-w-10 min-h-11 sm:min-w-11 flex items-center justify-center text-[#33475E] hover:text-[#0B5AA3] transition-colors" aria-label="Cart">
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M6 2L3 6v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="16" y1="10" x2="16" y2="14"/><line x1="8" y1="10" x2="8" y2="14"/></svg>
                {cart.items_count > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-[#1E3A5F] text-white text-xs font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cart.items_count > 99 ? '99+' : cart.items_count}
                  </span>
                )}
            </button>
          </div>
        </div>
      </nav>
      )}

      <AnimInit />

      {/* V5.2: Page enter animation */}
      <main id="main-content" className={"page-enter flex-1 min-h-[1100px]" + (KS_TERMINAL ? "" : " pt-16")}>
        <Suspense fallback={<div className="ks-container py-14" aria-hidden="true"><div className="shimmer h-5 w-32 mb-5 rounded" /><div className="shimmer h-11 w-2/3 max-w-xl mb-4 rounded" /><div className="shimmer h-4 w-1/2 max-w-md mb-10 rounded" /><div className="grid sm:grid-cols-3 gap-6"><div className="shimmer aspect-[4/3] rounded-2xl" /><div className="shimmer aspect-[4/3] rounded-2xl" /><div className="shimmer aspect-[4/3] rounded-2xl" /></div></div>}>
          {children}
        </Suspense>
      </main>

      {KS_TERMINAL ? (
        <Suspense fallback={null}>
          <TerminalFooter />
        </Suspense>
      ) : (<>
      <section aria-label="Delivery and guarantee" className="ks-guarantee">
        <div className="ks-container py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-4">
          {[["14-day replacement or refund","Swapped or refunded, no fault of yours."],["Key by email","To your order email. Keep it."],["Invoice on request","With a delivery record for business."],["Support in your timezone","Within 24 hours, Shenzhen (GMT+8)."]].map(([h,d]) => (
            <div key={h} className="flex items-start gap-2.5"><span aria-hidden="true" className="ks-guarantee-icon inline-flex items-center justify-center">✓</span><p className="text-[13.5px] leading-snug text-[#41546B]"><strong className="block text-[14.5px] text-[#0A1628]">{h}</strong>{d}</p></div>
          ))}
        </div>
      </section>
      <footer className="ks-dark-glow ks-footer text-white" style={{borderRadius:0}}>
      <div className="ks-container">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5 pb-6">
          <div>
            <p className="text-2xl font-extrabold tracking-tight">{t("brand.name")} <span className="text-sm font-bold text-[#9CC3E5] align-middle ml-1">{t("brand.partner")}</span></p>
            <p className="text-[15px] leading-relaxed text-[#B9CBE0] mt-2 max-w-[52ch]">Licence limits are stated up front, with the binding rule before the price.</p>
          </div>
          <div className="w-full max-w-[460px] lg:pt-1">
            <p className="text-sm text-[#B9CBE0] mb-4">Support within 24 hours · Shenzhen (GMT+8)</p>
          <div>
            <label htmlFor="newsletter-email" className="block text-sm font-semibold text-white mb-2">Licence dates and guide updates, occasionally</label>
            <div className="flex items-center gap-3 min-w-0">
            <div className="ks-newsletter">
            <input id="newsletter-email" name="email" type="email" autoComplete="email" placeholder={t("footer.email_placeholder")} />
            <button onClick={function(){ const el=document.getElementById("newsletter-email") as HTMLInputElement | null; if(el&&el.value){ if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim())){ setNewsMsg("Please enter a valid email address."); el.focus(); return; } pushEvent("lead",{form_name:"footer_newsletter",email_present:true}); fetch(api("/api/consumer/newsletter"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:el.value.trim()})}).then(function(r){return r.json()}).then(function(d){ el.value=""; setNewsMsg(d.message||"Subscribed!"); }).catch(function(){ setNewsMsg("Error. Please try again."); }); } }}>{t("footer.subscribe")}</button>
            </div>
            <a href="https://www.facebook.com/profile.php?id=61595087136328" target="_blank" rel="noopener noreferrer" className="text-white/90 hover:text-white transition-colors flex-none" aria-label="Facebook">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            </div>
            {newsMsg && <p className="text-sm text-[#B9CBE0] mt-2" role="status">{newsMsg}</p>}
          </div>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-6 pb-6 border-b border-white/10">
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Products</h3>
            <ul className="space-y-2">
            <li><Link to="/product-category/windows" className="text-sm text-[#B9C9E2] hover:text-white transition">Windows keys</Link></li>
            <li><Link to="/product-category/office" className="text-sm text-[#B9C9E2] hover:text-white transition">Office keys</Link></li>
            <li><Link to="/product-category/iot-enterprise" className="text-sm text-[#B9C9E2] hover:text-white transition">IoT & Server</Link></li>
            <li><a href="/compare/windows-11-pro-vs-home" className="text-sm text-[#B9C9E2] hover:text-white transition">Compare editions</a></li>
            <li><Link to="/products" className="text-sm text-[#B9C9E2] hover:text-white transition">All products</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">For Business</h3>
            <ul className="space-y-2">
            <li><Link to="/b2b" className="text-sm text-[#B9C9E2] hover:text-white transition">B2B volume quotes</Link></li>
            <li><Link to="/resellers" className="text-sm text-[#B9C9E2] hover:text-white transition">Resellers</Link></li>
            <li><Link to="/b2b/how-it-works" className="text-sm text-[#B9C9E2] hover:text-white transition">How ordering works</Link></li>
            <li><Link to="/licensing" className="text-sm text-[#B9C9E2] hover:text-white transition">Licensing</Link></li>
            <li><Link to="/microsoft-licensing-rules" className="text-sm text-[#B9C9E2] hover:text-white transition">Microsoft licensing rules</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Help & Guides</h3>
            <ul className="space-y-2">
            <li><Link to="/support" className="text-sm text-[#B9C9E2] hover:text-white transition">Support</Link></li>
            <li><Link to="/faq" className="text-sm text-[#B9C9E2] hover:text-white transition">FAQ</Link></li>
            <li><Link to="/blog/windows-activation-guides" className="text-sm text-[#B9C9E2] hover:text-white transition">Activation guides</Link></li>
            <li><Link to="/tools" className="text-sm text-[#B9C9E2] hover:text-white transition">Tools</Link></li>
            <li><Link to="/blog" className="text-sm text-[#B9C9E2] hover:text-white transition">Guides & News</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white mb-3">Company & Legal</h3>
            <ul className="space-y-2">
            <li><Link to="/about" className="text-sm text-[#B9C9E2] hover:text-white transition">About</Link></li>
            <li><Link to="/contact" className="text-sm text-[#B9C9E2] hover:text-white transition">Contact</Link></li>
            <li><Link to="/refund" className="text-sm text-[#B9C9E2] hover:text-white transition">Refund</Link></li>
            <li><Link to="/terms" className="text-sm text-[#B9C9E2] hover:text-white transition">Terms</Link></li>
            <li><Link to="/privacy" className="text-sm text-[#B9C9E2] hover:text-white transition">Privacy</Link></li>
            <li><Link to="/cookies" className="text-sm text-[#B9C9E2] hover:text-white transition">Cookies</Link></li>
            <li><Link to="/disclaimer" className="text-sm text-[#B9C9E2] hover:text-white transition">Disclaimer</Link></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between mt-4 pt-4"><p className="text-sm text-white/85">{t("footer.rights_ext")}</p><p className="ks-statusline" style={{color:"#B9CBE0"}}><span className="ks-dot" aria-hidden="true" />Shenzhen (GMT+8) · Support within 24 hours · OEM Windows · Perpetual Office · IoT &amp; Server</p></div>
        <p className="r9-foot-fields"><span>Operator <b>Shenzhen LogiCtech Technology Co., Ltd.</b></span><span>Support <b>within 24 hours, Shenzhen (GMT+8)</b></span><span>Catalogue <b>30 listings</b></span><span>Guides <b>185 articles</b></span></p>
        <p className="r9-foot-fields" style={{borderTop:0,paddingTop:0}}><span>Tools:</span><Link to="/tools/error-code-lookup">Error code lookup</Link><Link to="/tools/license-chooser">Which licence type fits?</Link><Link to="/tools/esu-checker">Windows 10 ESU check</Link></p>
        <div className="ks-foot-mark-wrap" aria-hidden="true"><p className="ks-foot-mark">KEYS-STARTER</p></div>
      </div>
    </footer>
      </>)}

      <WhatsAppButton />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
    <BrowserRouter>
          <SeoManager />
          <Layout>
          <Routes>
            <Route path="/" element={KS_TERMINAL ? <TerminalHomePage /> : <HomePage />} />
            <Route path="/store" element={<Navigate to="/products" replace />} />
            <Route path="/shop" element={<Navigate to="/products" replace />} />
            <Route path="/products" element={KS_TERMINAL ? <TerminalStorePage /> : <StorePage />} />
            <Route path="/product/:slug" element={KS_TERMINAL ? <TerminalProductPage /> : <ProductPage />} />
            <Route path="/product-category/:slug" element={<CategoryLandingPage />} />
            <Route path="/account" element={<AccountPage />} />
            <Route path="/support" element={KS_TERMINAL ? <TerminalSupportPage /> : <SupportPage />} />
            <Route path="/b2b" element={KS_TERMINAL ? <TerminalB2bPage /> : <B2bPage />} />
            <Route path="/resellers" element={<ResellersPage />} />
            <Route path="/blog" element={KS_TERMINAL ? <TerminalBlogPage /> : <BlogPage />} />
            <Route path="/blog/:slug" element={<BlogArticlePage />} />
            <Route path="/faq" element={KS_TERMINAL ? <TerminalFaqPage /> : <FaqPage />} />
            <Route path="/black-friday" element={<BlackFridayPage />} />
            <Route path="/deals" element={<DealsPage />} />
            <Route path="/contact" element={KS_TERMINAL ? <TerminalContactPage /> : <ContactPage />} />
            <Route path="/about" element={KS_TERMINAL ? <TerminalAboutPage /> : <AboutPage />} />
            <Route path="/changelog" element={KS_TERMINAL ? <TerminalChangelogPage /> : <ChangelogPage />} />
            <Route path="/links" element={KS_TERMINAL ? <TerminalLinksPage /> : <LinksPage />} />
            <Route path="/downloads" element={<DownloadsPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/refund" element={<RefundPage />} />
            <Route path="/cookies" element={<CookiesPage />} />
            <Route path="/disclaimer" element={<DisclaimerPage />} />
            <Route path="/licensing" element={<LicensingPage />} />
            <Route path="/tools" element={<ToolsHubPage />} />
            <Route path="/tools/error-code-lookup" element={<ErrorCodeLookupPage />} />
            <Route path="/tools/license-chooser" element={<LicenseChooserPage />} />
            <Route path="/tools/esu-checker" element={<EsuCheckerPage />} />
            <Route path="/microsoft-licensing-rules" element={<RulesPage />} />
            <Route path="/b2b/how-it-works" element={<B2bHowItWorksPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
    </BrowserRouter>
    </CartProvider>
  );
}
