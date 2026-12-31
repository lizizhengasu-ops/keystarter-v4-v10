import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { products } from "./data/products";
import { PRODUCT_IMAGES } from "./data/product-images";
import Portal from "./Portal";
import { useTranslation } from "react-i18next";


export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useTranslation();
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const SYN: Record<string, string> = { licence: "license", licences: "license", win11: "windows 11", win10: "windows 10", win: "windows", office365: "microsoft 365", o365: "microsoft 365", m365: "microsoft 365", svr: "server", rds: "remote desktop" };
  const normQ = q.toLowerCase().trim().split(/\s+/).map(w => SYN[w] || w).join(" ");
  const dist = (a: string, b: string) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1)); return d[a.length][b.length]; };
  const PAGES = [
    { n: "Activation error code lookup", d: "0xC004F074 error code tool", to: "/tools/error-code-lookup" },
    { n: "Which licence type fits?", d: "oem retail volume chooser tool license", to: "/tools/license-chooser" },
    { n: "Windows 10 ESU eligibility check", d: "esu extended security updates tool", to: "/tools/esu-checker" },
    { n: "Licensing rules tracker", d: "microsoft licensing rules dates", to: "/microsoft-licensing-rules" },
    { n: "Activation guides", d: "windows activation error guides blog", to: "/blog/windows-activation-guides" },
    { n: "For business / B2B", d: "bulk volume quote business", to: "/b2b" },
  ];
  const match = (text: string) => { const t = text.toLowerCase(); if (t.includes(normQ)) return true; const words = t.split(/[^a-z0-9]+/); return normQ.split(/\s+/).every(w => w.length < 4 ? t.includes(w) : words.some(x => x.startsWith(w) || dist(w, x) <= (w.length > 6 ? 2 : 1))); };
  const results = q.length >= 1 ? products.filter(p => match(p.n + " " + p.d)) : [];
  const pageResults = q.length >= 2 ? PAGES.filter(p => match(p.n + " " + p.d)) : [];
  const suggestion = q.length >= 4 && results.length === 0 ? products.map(p => ({ p, d: Math.min(...p.n.toLowerCase().split(/[^a-z0-9]+/).map((w: string) => dist(normQ.split(" ")[0], w))) })).sort((a, b) => a.d - b.d)[0] : undefined;

  useEffect(() => {
    if (open && inputRef.current) {
      setTimeout(() => { if (inputRef.current) inputRef.current.focus(); }, 100);
    }
    if (!open) setQ("");
  }, [open]);

  const [selIdx, setSelIdx] = useState(-1);
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { onClose(); return; }
      if (e.key === "ArrowDown") { e.preventDefault(); setSelIdx(i => Math.min(i + 1, results.length - 1)); }
      if (e.key === "ArrowUp") { e.preventDefault(); setSelIdx(i => Math.max(i - 1, 0)); }
      if (e.key === "Enter" && selIdx >= 0 && results[selIdx]) {
        window.location.href = "/product/" + results[selIdx].slug;
        onClose();
      }
    };
    if (open) { window.addEventListener("keydown", handleKey); setSelIdx(-1); }
    return () => window.removeEventListener("keydown", handleKey);
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [open, onClose, results, selIdx]);

  if (!open) return null;

  return <Portal>
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, zIndex: 100,
      background: "rgba(10,22,40,0.45)", backdropFilter: "blur(14px)",
      display: "flex", justifyContent: "center"
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        width: "100%", maxWidth: 680, marginTop: 88, padding: "0 16px"
      }}>
        {/* Search input */}
        <div style={{
          display: "flex", alignItems: "center",
          background: "#fff", borderRadius: 20, padding: "0 18px", border: "1px solid #D5E0EC",
          boxShadow: "0 24px 48px -20px rgba(10,22,40,0.45)"
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#41546B" strokeWidth="2" style={{flexShrink:0}}>
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input ref={inputRef} autoFocus placeholder={t("search.placeholder")} value={q} onChange={e => setQ(e.target.value)}
            style={{
              width: "100%", fontSize: 19, padding: "16px 14px", border: "none",
              background: "transparent", color: "#0A1628", outline: "none"
            }} />
          {q && (
            <div onClick={() => setQ("")} className="cursor-pointer shrink-0">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6e6e73" strokeWidth="1.5">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </div>
          )}
        </div>

        {/* Results */}
        {q.length >= 1 && (
          <div style={{
            background: "#fff", borderRadius: 20, marginTop: 10, overflow: "hidden", border: "1px solid #D5E0EC",
            boxShadow: "0 24px 48px -20px rgba(10,22,40,0.4)"
          }}>
            {results.length === 0 && pageResults.length === 0 ? (
              <div style={{padding:"24px 18px",textAlign:"center",color:"#41546B",fontSize:15}}>
                {t("search.no_results")} "{q}"
                {suggestion && suggestion.d <= 2 && <div style={{marginTop:8}}>Did you mean <Link to={"/product/"+suggestion.p.slug} onClick={onClose} style={{color:"#0B5AA3",fontWeight:700}}>{suggestion.p.n}</Link>?</div>}
                <div style={{marginTop:8}}><Link to="/products" onClick={onClose} style={{color:"#0B5AA3"}}>Browse all products</Link>{" · "}<Link to="/tools" onClick={onClose} style={{color:"#0B5AA3"}}>Free tools</Link></div>
              </div>
            ) : (
              <>
                <div style={{padding:"12px 18px 4px",fontSize:12.5,fontWeight:700,color:"#41546B",textTransform:"uppercase",letterSpacing:".05em"}}>
                  {t("search.products", "Products")}
                </div>
                {results.map((p,i) => (
                  
                  <Link key={i} to={"/product/"+p.slug} onClick={onClose}
                    style={{
                      display:"flex",alignItems:"center",gap:12,padding:"10px 18px",
                      textDecoration:"none",color:"inherit",transition:"background 0.15s",
                      borderBottom: i < results.length-1 ? "1px solid #E7EEF6" : "none"
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = "#EEF5FC"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                    <div style={{width:36,height:54,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",overflow:"hidden",borderRadius:6,background:"#EEF5FC"}}>
                      {PRODUCT_IMAGES[p.slug] ? <img src={PRODUCT_IMAGES[p.slug]} alt="" style={{width:"100%",height:"100%",objectFit:"contain"}} /> : <span style={{fontSize:14,fontWeight:600,color:"#6e6e73"}}>{p.n[0]}</span>}
                    </div>
                    <div style={{flex:1}}>
                      <p style={{fontSize:15.5,fontWeight:700,color:"#0A1628",marginBottom:2}}>{p.n}</p>
                      <p style={{fontSize:13.5,color:"#41546B"}}>{p.d}</p>
                    </div>
                  </Link>
                ))}
                {pageResults.length > 0 && <>
                  <div style={{padding:"12px 18px 4px",fontSize:12.5,fontWeight:700,color:"#41546B",textTransform:"uppercase",letterSpacing:".05em"}}>Guides &amp; tools</div>
                  {pageResults.map((p,i) => (
                    <Link key={"pg"+i} to={p.to} onClick={onClose} style={{display:"block",padding:"10px 18px",textDecoration:"none",color:"inherit"}}>
                      <p style={{fontSize:15.5,fontWeight:700,color:"#0A1628"}}>{p.n}</p>
                    </Link>
                  ))}
                </>}
              </>
            )}
          </div>
        )}

        {/* Suggestions when empty */}
        {q.length === 0 && (
          <div style={{
            background: "#fff", borderRadius: 20, marginTop: 10, overflow: "hidden", border: "1px solid #D5E0EC",
            boxShadow: "0 24px 48px -20px rgba(10,22,40,0.4)", padding: "18px"
          }}>
            <p style={{fontSize:12.5,fontWeight:700,color:"#41546B",textTransform:"uppercase",letterSpacing:".05em",marginBottom:12}}>{t("search.quick_links")}</p>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {[{n:"Windows 11 Pro - ",s:"windows-11-pro"},{n:"Windows 10 Pro - ",s:"windows-10-pro"},{n:"Office 2021 Pro - ",s:"office-2021-pro"},{n:"Win Server 2022 - ",s:"win-svr-2022"},{n:t("store.title"),s:"store",a:"/products"}].map((l,i) => (
                <Link key={i} to={l.a||"/product/"+l.s} onClick={onClose} style={{display:"block",fontSize:15,fontWeight:400,color:"#1E3A5F",textDecoration:"none",padding:"6px 0",borderBottom:i<4?"1px solid #f0f0f2":"none",transition:"color 0.2s"}} onMouseEnter={e=>e.currentTarget.style.color="#0077ed"} onMouseLeave={e=>e.currentTarget.style.color="#1E3A5F"}>{l.n}</Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  </Portal>;
}

