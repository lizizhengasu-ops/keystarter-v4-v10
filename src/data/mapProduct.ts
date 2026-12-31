 // Map WooCommerce API product data to SPA format
 // API: /wp-json/wc/store/v1/products  (no auth needed)
 // API: /wp-json/wc/v3/products  (needs API key)
 
 import { products as localProducts } from "./products";
 import { api } from "../site-config";
 
export interface SPAProduct {
  slug: string;
  name: string;
  price: number;
  regularPrice?: number;
  description: string;
   specs: Record<string, string>;
   color: string;
   category?: string;
   categorySlugs?: string[];
   image?: string;
   rating?: number;
   reviewCount?: number;
 }
 
 const DEFAULT_SPECS = {
   version: "",
   platform: "PC / 64-bit",
   lang: "Multi-language",
   activation: "Digital License",
   type: "Retail",
   support: "See lifecycle",
 };
 
 // Map Store API product to SPA format
 export function mapStoreProduct(apiItem: any): SPAProduct | null {
   if (!apiItem || !apiItem.slug) return null;
   
   // Try to find local product for specs/color fallback
   const local = localProducts.find(p => p.slug === apiItem.slug);
   
 return {
   slug: apiItem.slug,
   name: apiItem.name || apiItem.title || local?.n || apiItem.slug,
    price: apiItem.prices?.price ? parseFloat(apiItem.prices.price) / 100 : (local?.p || 0),
   regularPrice: apiItem.prices?.regular_price ? parseFloat(apiItem.prices.regular_price) / 100 : 0,
   description: apiItem.description || apiItem.short_description || local?.d || "",
   specs: local?.specs || DEFAULT_SPECS,
   color: local?.c || "#1E3A5F",
   category: apiItem.categories?.[0]?.name || "",
   categorySlugs: (apiItem.categories || []).map((c: any) => c.slug).filter(Boolean),
   image: apiItem.images?.[0]?.src || "",
   rating: apiItem.average_rating ? parseFloat(apiItem.average_rating) : undefined,
   reviewCount: apiItem.review_count ? parseInt(apiItem.review_count) : undefined,
 };
 }
 
 // Map WC REST API v3 product to SPA format
 export function mapV3Product(apiItem: any): SPAProduct | null {
   if (!apiItem || !apiItem.slug) return null;
   
   const local = localProducts.find(p => p.slug === apiItem.slug);
   
 return {
   slug: apiItem.slug,
   name: apiItem.name || local?.n || apiItem.slug,
    price: apiItem.price ? parseFloat(apiItem.price) / 100 : (local?.p || 0),
   regularPrice: apiItem.regular_price ? parseFloat(apiItem.regular_price) / 100 : 0,
   description: apiItem.short_description || apiItem.description || local?.d || "",
     specs: local?.specs || DEFAULT_SPECS,
     color: local?.c || "#1E3A5F",
     category: apiItem.categories?.[0]?.name || "",
     categorySlugs: (apiItem.categories || []).map((c: any) => c.slug).filter(Boolean),
     image: apiItem.images?.[0]?.src || "",
     rating: apiItem.average_rating ? parseFloat(apiItem.average_rating) : undefined,
     reviewCount: apiItem.review_count ? parseInt(apiItem.review_count) : undefined,
   };
 }
 
 // Batch: fetch products with language support
export async function fetchProducts(lang = "en", useV3 = false): Promise<SPAProduct[]> {
  const langSuffix = lang !== "en" ? `?lang=${lang}&per_page=100` : "?per_page=100";
  const apiPath = useV3 ? "/wp-json/wc/v3/products" : "/wp-json/wc/store/v1/products";
  // 2026-09-29 data hygiene: QA SKUs must never reach the storefront grid.
  // The Store API ignores catalog visibility (WC 11.1 verified — hidden
  // products still returned), so filter at the consumer.
  const QA_SLUGS = new Set(["testms", "testms2"]);

   try {
    const earlyList = (window as any).__ksListPromise;
    if (earlyList && !useV3 && lang === "en") {
      const data = await earlyList;
      if (Array.isArray(data)) return (data as { slug?: string }[]).filter((p) => !QA_SLUGS.has(p.slug ?? "")).map(mapStoreProduct).filter(Boolean) as SPAProduct[];
    }
    const res = await fetch(`${api(apiPath)}${langSuffix}`, {
      signal: AbortSignal.timeout(8000)
    });
     if (!res.ok) throw new Error(`HTTP ${res.status}`);
     const data = await res.json();

     if (!Array.isArray(data)) return [];
     const mapper = useV3 ? mapV3Product : mapStoreProduct;
    return (data as { slug?: string }[])
      .filter((p) => !QA_SLUGS.has(p.slug ?? ""))
      .map(mapper).filter(Boolean) as SPAProduct[];
   } catch (err) {
     console.warn("fetchProducts failed, using local fallback:", err);
     return localProducts.map(p => ({
       slug: p.slug,
       name: p.n,
       price: p.p,
       regularPrice: 0,
       description: p.d,
       specs: p.specs || DEFAULT_SPECS,
       color: p.c || "#1E3A5F",
     }));
   }
 }
 
 // Single: fetch one product by slug
 export async function fetchProduct(slug: string, lang = "en"): Promise<SPAProduct | null> {
   const langSuffix = lang !== "en" ? `&lang=${lang}` : "";
   const url = api(`/wp-json/wc/store/v1/products?slug=${encodeURIComponent(slug)}&per_page=1${langSuffix}`);
   try {
     const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
     if (res.ok) {
       const data = await res.json();
       if (Array.isArray(data) && data.length > 0) {
         const mapped = mapStoreProduct(data[0]);
         if (mapped) return mapped;
       }
     }
   } catch (err) {
     console.warn("fetchProduct single failed, falling back to full list:", err);
   }
   // Fallback: full list then find (covers API slug-param gaps)
   const all = await fetchProducts(lang);
   return all.find(p => p.slug === slug) || null;
 }
