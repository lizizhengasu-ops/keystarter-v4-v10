// v6.1.23f
declare const __BUILD_TIME__: string;
import { BrowserRouter, Routes, Route, Link, useLocation, Navigate } from "react-router-dom";
import { lazy, Suspense, useEffect, useState } from "react";
import SearchOverlay from "./SearchOverlay";
import WooCartFlyout from "./components/WooCartFlyout";
import SeoManager from "./components/SeoManager";
import { CartProvider, useCart } from "./data/CartContext";
import HomePage from "./pages/Home";
import CategoryLandingPage from "./pages/CategoryLanding";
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
import CookieConsent from "./components/CookieConsent";
const PrivacyPage = lazy(() => import("./pages/Privacy"));
const TermsPage = lazy(() => import("./pages/Terms"));
const RefundPage = lazy(() => import("./pages/Refund"));
const DisclaimerPage = lazy(() => import("./pages/Disclaimer"));
const LicensingPage = lazy(() => import("./pages/Licensing"));
const CookiesPage = lazy(() => import("./pages/Cookies"));
const LinksPage = lazy(() => import("./pages/Links"));
const DownloadsPage = lazy(() => import("./pages/Downloads"));
import LanguageSwitcher from "./LanguageSwitcher";
import { useTranslation } from "react-i18next";
import { pushEvent } from "./tracking";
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
    <svg className="w-5 h-5" viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="50" r="40" stroke="#1d1d1f" strokeWidth="1.2" />
      <ellipse cx="50" cy="50" rx="36" ry="14" stroke="#1E3A5F" strokeWidth="1.2" transform="rotate(-30 50 50)" className="anim-spin-cw" style={{ transformOrigin: "50px 50px" }} />
      <ellipse cx="50" cy="50" rx="36" ry="14" stroke="#1E3A5F" strokeWidth="1.2" transform="rotate(30 50 50)" className="anim-spin-ccw" style={{ transformOrigin: "50px 50px" }} />
      <circle cx="50" cy="50" r="5" fill="#1E3A5F" className="anim-pulse" />
    </svg>
  );
}


function Layout({ children }: { children: any }) {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [navOpen, setNavOpen] = useState(false);
  const { t } = useTranslation();
  const { cart, flushCart } = useCart();

  useEffect(()=>{const bt=document.getElementById("back-top");if(bt)bt.classList.toggle("visible",window.scrollY>300);})

  useEffect(() => {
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
    const h = () => { const s = document.documentElement; setScrollPct((s.scrollTop / (s.scrollHeight - s.clientHeight)) * 100); };
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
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
    <div className={"min-h-[1400px] flex flex-col antialiased" + (KS_TERMINAL ? "" : " bg-[#f5f5f7] text-[#1d1d1f]")} style={KS_TERMINAL ? undefined : { fontFamily: "'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif" }}>
      <span data-build={typeof __BUILD_TIME__ !== 'undefined' ? __BUILD_TIME__ : ''} style={{display:'none'}} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
      <WooCartFlyout open={cartOpen} onClose={() => setCartOpen(false)} />
      {!KS_TERMINAL && <NavDrawer open={navOpen} onClose={() => setNavOpen(false)} isHomepage={location.pathname === "/"} />}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-[#1E3A5F] z-[9999]" style={{ transform: `scaleX(${scrollPct / 100})`, transformOrigin: "left", transition: "transform 0.1s" }} />

      {KS_TERMINAL ? (
        <Suspense fallback={null}>
          <TerminalHeader onSearch={() => setSearchOpen(true)} onCart={() => { flushCart(); setCartOpen(true); }} cartCount={cart.items_count} />
        </Suspense>
      ) : (
      <nav className="nav-fade fixed top-0 z-50 w-full h-12 bg-white/75 border-b border-[#e8e8ed] backdrop-blur-[20px]">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8 h-full flex items-center justify-between">
                    <button onClick={()=>setNavOpen(true)} className="md:hidden min-w-11 min-h-11 flex items-center justify-center text-[#1d1d1f]/70 hover:text-[#1d1d1f] transition-colors mr-1" aria-label="Menu">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
<Link to="/" className="flex items-center space-x-2 v5-card-light rounded-lg px-2 -ml-2" aria-label={SITE.siteName + " Home"}>
            <KeyStarterLogo />
            <span className="max-[420px]:hidden text-sm font-semibold tracking-tight text-[#1d1d1f]">{t("brand.name")}</span>
            <span className="hidden sm:inline bg-blue-50 text-[#1E3A5F] text-xs font-semibold px-1.5 py-0.5 rounded border border-blue-200">{t("brand.partner")}</span>
          </Link>
          <div className="hidden md:flex items-center space-x-6 text-xs font-medium text-[#1d1d1f]/80">
            {location.pathname === "/" ? (
              <>
                <Link to="/products" className="hover:text-[#1E3A5F] transition-colors">{t("nav.products", "Products")}</Link>
                <a href="/#store" className="hover:text-[#1E3A5F] transition-colors">{t("nav.store")}</a>
                <a href="/#business" aria-label="Enterprise B2B licensing section" className="hover:text-[#1E3A5F] transition-colors">{t("nav.enterprise")}</a>
                <Link to="/resellers" className="hover:text-[#1E3A5F] transition-colors">{t("nav.resellers", "Resellers")}</Link>
                <a href="/#compare" className="hover:text-[#1E3A5F] transition-colors">{t("nav.compare")}</a>
                <a href="/#support" className="hover:text-[#1E3A5F] transition-colors">{t("nav.support")}</a>
                <a href="/#portal" className="hover:text-[#1E3A5F] transition-colors">{t("nav.portal")}</a>
                <Link to="/blog" className="hover:text-[#1E3A5F] transition-colors">{t("nav.blog")}</Link>
</>
            ) : (
              <>
                <Link to="/products" className="hover:text-[#1E3A5F] transition-colors">{t("nav.products", "Products")}</Link>
                <Link to="/b2b" className="hover:text-[#1E3A5F] transition-colors">{t("nav.enterprise")}</Link>
                <Link to="/resellers" className="hover:text-[#1E3A5F] transition-colors">{t("nav.resellers", "Resellers")}</Link>
               <Link to="/support" className="hover:text-[#1E3A5F] transition-colors">{t("nav.support")}</Link>
                <Link to="/blog" className="hover:text-[#1E3A5F] transition-colors">Blog</Link>
</>
            )}
          </div>
          <div className="flex items-center space-x-1 sm:space-x-4">
            <button onClick={()=>setSearchOpen(true)} className="min-w-11 min-h-11 flex items-center justify-center text-[#1d1d1f]/70 hover:text-[#1d1d1f] transition-colors" aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </button>
          <LanguageSwitcher />
              <a href="/my-account/" className="min-w-11 min-h-11 flex items-center justify-center text-[#1d1d1f]/70 hover:text-[#1d1d1f] transition-colors" aria-label={t("nav.account")}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </a>
            <button onClick={() => { flushCart(); setCartOpen(true); }} className="relative min-w-11 min-h-11 flex items-center justify-center text-[#1d1d1f]/70 hover:text-[#1d1d1f] transition-colors" aria-label="Cart">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 2L3 6v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="16" y1="10" x2="16" y2="14"/><line x1="8" y1="10" x2="8" y2="14"/></svg>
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
      <main className={"page-enter flex-1 min-h-[1100px]" + (KS_TERMINAL ? "" : " pt-12")}>
        <Suspense fallback={<div className="min-h-[60vh]"></div>}>
          {children}
        </Suspense>
      </main>

      {KS_TERMINAL ? (
        <Suspense fallback={null}>
          <TerminalFooter />
        </Suspense>
      ) : (
      <footer className="bg-[#0b0b0d] text-white py-16 border-t border-white/10">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-white/10 mb-8">
          <div>
            <h2 className="text-[13px] font-bold uppercase tracking-wider text-white mb-4">{t("nav.products")}</h2>
            <div className="space-y-2">
              <Link to="/products" className="block text-sm font-semibold text-orange-400 underline underline-offset-4 decoration-orange-400/40 hover:text-orange-300 hover:decoration-orange-300 transition">{t("footer.christmas", "Christmas offers")}</Link>
              <Link to="/products" className="block text-sm font-medium text-white underline underline-offset-4 decoration-white/30 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">Products</Link>
              <a href="/#store" className="block text-sm font-medium text-white underline underline-offset-4 decoration-white/30 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">{t("nav.store")}</a>
              <Link to="/b2b" className="block text-sm font-medium text-white underline underline-offset-4 decoration-white/30 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">{t("nav.enterprise")}</Link>
              <Link to="/resellers" className="block text-sm font-medium text-white underline underline-offset-4 decoration-white/30 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">{t("nav.resellers", "Resellers")}</Link>
            </div>
          </div>
          <div>
            <h2 className="text-[13px] font-bold uppercase tracking-wider text-white mb-4">{t("footer.support")}</h2>
            <div className="space-y-2">
              <Link to="/support" className="block text-sm font-medium text-white underline underline-offset-4 decoration-white/30 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">{t("footer.help_center")}</Link>
              <Link to="/faq" className="block text-sm font-medium text-white underline underline-offset-4 decoration-white/30 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">{t("footer.faq")}</Link>
              <a href="/#compare" className="block text-sm font-medium text-white underline underline-offset-4 decoration-white/30 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">{t("nav.compare")}</a>
              <a href="/#portal" className="block text-sm font-medium text-white underline underline-offset-4 decoration-white/30 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">{t("footer.fulfillment")}</a>
            </div>
          </div>
          <div>
            <h2 className="text-[13px] font-bold uppercase tracking-wider text-white mb-4">{t("nav.company")}</h2>
            <div className="space-y-2">
              <Link to="/blog" className="block text-sm font-medium text-white underline underline-offset-4 decoration-white/30 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">{t("nav.blog")}</Link>
              <Link to="/links" className="block text-sm font-medium text-white underline underline-offset-4 decoration-white/30 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">Quick Links</Link>
              <Link to="/about" className="block text-sm font-medium text-white underline underline-offset-4 decoration-white/30 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">{t("footer.about")}</Link>
              <Link to="/resellers" className="block text-sm font-medium text-white underline underline-offset-4 decoration-white/30 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">Reseller Programme</Link>
              <Link to="/contact" className="block text-sm font-medium text-white underline underline-offset-4 decoration-white/30 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">{t("footer.contact")}</Link>
            </div>
          </div>
          <div>
            <h2 className="text-[13px] font-bold uppercase tracking-wider text-white mb-4">{t("nav.legal")}</h2>
            <div className="space-y-2">
              <Link to="/privacy" className="block text-sm font-medium text-white underline underline-offset-4 decoration-white/30 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">{t("footer.privacy")}</Link>
              <Link to="/terms" className="block text-sm font-medium text-white underline underline-offset-4 decoration-white/30 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">{t("footer.terms")}</Link>
              <Link to="/refund" className="block text-sm font-medium text-white underline underline-offset-4 decoration-white/30 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">{t("footer.refund")}</Link>
              <Link to="/cookies" className="block text-sm font-medium text-white underline underline-offset-4 decoration-white/30 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">{t("footer.cookies", "Cookies")}</Link>
            </div>
          </div>
        </div>
        {/* Crawl-path leverage: sitewide footer links to core guides, categories
            and support pages (GSC coverage stuck-page rescue batch). */}
        <div className="border-b border-white/10 mb-8 pb-8">
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-white mb-3">Popular</h2>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <Link to="/product-category/windows" className="text-white/90 underline underline-offset-4 decoration-white/25 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">Windows Keys</Link>
            <Link to="/product-category/office" className="text-white/90 underline underline-offset-4 decoration-white/25 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">Office Keys</Link>
            <Link to="/product-category/server-sql" className="text-white/90 underline underline-offset-4 decoration-white/25 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">Server &amp; SQL Keys</Link>
            <Link to="/product-category/iot-enterprise" className="text-white/90 underline underline-offset-4 decoration-white/25 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">IoT Enterprise</Link>
            <Link to="/product/office-2019-pro-plus" className="text-white/90 underline underline-offset-4 decoration-white/25 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">Office 2019 Pro Plus</Link>
            <Link to="/support" className="text-white/90 underline underline-offset-4 decoration-white/25 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">Support Center</Link>
            <Link to="/blog/enterprise-bulk-windows-office-buying-process" className="text-white/90 underline underline-offset-4 decoration-white/25 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">Bulk Buying Process</Link>
            <Link to="/blog/how-to-activate-office-2021-phone" className="text-white/90 underline underline-offset-4 decoration-white/25 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">Activate Office by Phone</Link>
            <Link to="/blog/how-to-download-windows-10-iso-official" className="text-white/90 underline underline-offset-4 decoration-white/25 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">Windows 10 ISO Download</Link>
            <Link to="/blog/is-office-2021-still-worth-buying" className="text-white/90 underline underline-offset-4 decoration-white/25 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">Is Office 2021 Still Worth It?</Link>
            <Link to="/blog/safe-microsoft-key-buying-risks-guide" className="text-white/90 underline underline-offset-4 decoration-white/25 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">Safe Buying Guide</Link>
            <Link to="/blog/windows-11-pro-key-buying-guide-2026" className="text-white/90 underline underline-offset-4 decoration-white/25 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">Windows 11 Pro Buying Guide</Link>
            <Link to="/blog/windows-key-blocked-0xc004c060-fix" className="text-white/90 underline underline-offset-4 decoration-white/25 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">Fix Error 0xC004C060</Link>
            <Link to="/blog/windows-office-key-language-region" className="text-white/90 underline underline-offset-4 decoration-white/25 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">Multilingual &amp; Region Keys</Link>
            <Link to="/blog/sql-server-iot-licensing-guide" className="text-white/90 underline underline-offset-4 decoration-white/25 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">SQL Server 2022 Licensing</Link>
            <Link to="/blog/windows-server-2025-vs-2022" className="text-white/90 underline underline-offset-4 decoration-white/25 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">Windows Server 2025 Licensing</Link>
          </div>
        </div>
        <div className="border-b border-white/10 mb-8 pb-8 text-center">
          <h2 className="text-[13px] font-bold uppercase tracking-wider text-white mb-3">{t("footer.stay_updated")}</h2>
          <p className="text-sm text-white mb-4">{t("footer.newsletter")}</p>
          <div className="flex max-w-sm mx-auto gap-2">
            <input id="newsletter-email" name="email" aria-label="Email" type="email" placeholder={t("footer.email_placeholder")} className="flex-1 min-h-[44px] px-3 py-2 rounded-lg text-sm bg-white/10 border border-white/15 text-white placeholder-white/80 focus:outline-none focus:border-[#1E3A5F]" />
            <button onClick={function(){ const el=document.getElementById("newsletter-email") as HTMLInputElement | null; if(el&&el.value){ if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.value.trim())){ alert("Please enter a valid email address."); el.focus(); return; } pushEvent("lead",{form_name:"footer_newsletter",email_present:true}); fetch(api("/api/consumer/newsletter"),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:el.value.trim()})}).then(function(r){return r.json()}).then(function(d){ el.value=""; alert(d.message||"Subscribed!"); }).catch(function(){ alert("Error. Please try again."); }); } }} className="min-h-[44px] bg-[#1E3A5F] text-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-[#152A47] transition border-none cursor-pointer">{t("footer.subscribe")}</button>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-6 pb-8 mb-8 border-b border-white/10 md:flex-row text-center md:text-left">
          <div>
            <span className="text-lg font-bold text-white">{t("footer.brand_title")}</span>
            <p className="text-sm text-white mt-1">{t("footer.brand_desc")}</p>
          </div>
          <div className="flex items-center space-x-3 my-3 md:my-0">
            <a href="https://www.facebook.com/profile.php?id=61595087136328" target="_blank" rel="noopener noreferrer" className="text-white/90 hover:text-white transition-colors" aria-label="Facebook">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
          </div>
          <div className="flex items-center space-x-4 text-white text-sm">
            <span>{t("footer.secure")}</span>
            <span>{t("footer.payments")}</span>
          </div>
        </div>
        <div className="flex flex-col justify-between text-sm text-white gap-4 md:flex-row">
          <p>{t("footer.rights_ext")}</p>
          <div className="flex space-x-4">
            <Link to="/disclaimer" className="text-sm font-medium text-white underline underline-offset-4 decoration-white/30 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">{t("footer.disclaimer")}</Link>
            <Link to="/privacy" className="text-sm font-medium text-white underline underline-offset-4 decoration-white/30 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">{t("footer.privacy")}</Link>
            <Link to="/licensing" className="text-sm font-medium text-white underline underline-offset-4 decoration-white/30 hover:decoration-[#B9C9E2] hover:text-[#B9C9E2] transition">{t("footer.licensing")}</Link>
          </div>
        </div>
      </div>
    </footer>
      )}

      <div className="back-top" id="back-top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} role="button" aria-label="Back to top" tabIndex={0} onKeyDown={(e)=>e.key==="Enter"&&window.scrollTo({top:0,behavior:"smooth"})}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5"><polyline points="18 15 12 9 6 15"/></svg>
      </div>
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
            <Route path="*" element={<NotFound />} />
          </Routes>
      <CookieConsent />
        </Layout>
    </BrowserRouter>
    </CartProvider>
  );
}
