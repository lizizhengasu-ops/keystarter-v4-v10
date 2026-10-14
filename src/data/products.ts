const baseProducts = [
  // === OEM Direct (Official Microsoft) - WC IDs 652-655 ===
  { slug: 'windows-11-pro-official', n: 'Windows 11 Pro OEM Key Official', p: 49, c: '#7c3aed', d: 'Official Microsoft order - screenshot delivery', specs: { version: 'Windows 11 Pro', platform: 'PC / 64-bit', lang: 'Multi-language', activation: 'Digital License', type: 'Microsoft Direct OEM', support: 'Lifetime' } },
  { slug: 'windows-10-pro-official', n: 'Windows 10 Pro OEM Key Official', p: 49, c: '#7fba00', d: 'Official Microsoft order - screenshot delivery', specs: { version: 'Windows 10 Pro', platform: 'PC / 64-bit', lang: 'Multi-language', activation: 'Digital License', type: 'Microsoft Direct OEM', support: 'Lifetime' } },
  { slug: 'windows-11-home-official', n: 'Windows 11 Home OEM Key Official', p: 39, c: '#00a4ef', d: 'Official Microsoft order - screenshot delivery', specs: { version: 'Windows 11 Home', platform: 'PC / 64-bit', lang: 'Multi-language', activation: 'Digital License', type: 'Microsoft Direct OEM', support: 'Lifetime' } },
  { slug: 'windows-10-home-official', n: 'Windows 10 Home OEM Key Official', p: 39, c: '#00a4ef', d: 'Official Microsoft order - screenshot delivery', specs: { version: 'Windows 10 Home', platform: 'PC / 64-bit', lang: 'Multi-language', activation: 'Digital License', type: 'Microsoft Direct OEM', support: 'Lifetime' } },
  // === OEM Special Price - WC IDs 629-634 ===
  { slug: 'windows-11-pro', n: 'Windows 11 Pro OEM Key', p: 18, c: '#7c3aed', d: 'Special price - email delivery', specs: { version: 'Windows 11 Pro', platform: 'PC / 64-bit', lang: 'Multi-language', activation: 'Digital License', type: 'OEM', support: 'Lifetime' } },
  { slug: 'windows-10-pro', n: 'Windows 10 Pro OEM Key', p: 18, c: '#7fba00', d: 'Special price - email delivery', specs: { version: 'Windows 10 Pro', platform: 'PC / 64-bit', lang: 'Multi-language', activation: 'Digital License', type: 'OEM', support: 'Lifetime' } },
  { slug: 'windows-11-home', n: 'Windows 11 Home OEM Key', p: 13, c: '#00a4ef', d: 'Special price - email delivery', specs: { version: 'Windows 11 Home', platform: 'PC / 64-bit', lang: 'Multi-language', activation: 'Digital License', type: 'OEM', support: 'Lifetime' } },
  { slug: 'windows-10-home', n: 'Windows 10 Home OEM Key', p: 13, c: '#00a4ef', d: 'Special price - email delivery', specs: { version: 'Windows 10 Home', platform: 'PC / 64-bit', lang: 'Multi-language', activation: 'Digital License', type: 'OEM', support: 'Lifetime' } },
  { slug: 'office-2019-pro-plus', n: 'Office 2019 Professional Plus', p: 48, c: '#D83B01', d: '1 Device - lifetime license', specs: { version: 'Office 2019 Pro Plus', platform: 'Windows PC', lang: 'English', activation: 'Digital License', type: 'Perpetual License', support: 'Lifetime' } },
  { slug: 'office-2021-pro-plus', n: 'Office 2021 Professional Plus', p: 58, c: '#D83B01', d: '1 Device - latest classic Office', specs: { version: 'Office 2021 Pro Plus', platform: 'Windows PC', lang: 'English', activation: 'Digital License', type: 'Perpetual License', support: 'Lifetime' } },
  // === IoT Entry - WC IDs 637, 643, 646 ===
  { slug: 'win-11-iot-2024-entry', n: 'Win 11 IoT Ent LTSC 2024 Entry', p: 45, c: '#8f00ff', d: 'IoT device license - sticker delivery', specs: { version: 'Win 11 IoT Ent LTSC 2024', platform: 'IoT Device', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise IoT', support: 'Lifetime' } },
  { slug: 'win-10-iot-2021-entry', n: 'Win 10 IoT Ent 2021 LTSC Entry', p: 45, c: '#8f00ff', d: 'IoT device license - sticker delivery', specs: { version: 'Win 10 IoT Ent LTSC 2021', platform: 'IoT Device', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise IoT', support: 'Lifetime' } },
  { slug: 'win-10-iot-2019-entry', n: 'Win 10 IoT Ent 2019 LTSC Entry', p: 45, c: '#8f00ff', d: 'IoT device license - sticker delivery', specs: { version: 'Win 10 IoT Ent LTSC 2019', platform: 'IoT Device', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise IoT', support: 'Lifetime' } },
  // === Internal QA ===
  { slug: 'testms2', n: 'Test Product MS2', p: 0.1, c: '#6e6e73', d: 'Internal test product - not a real license', specs: { version: 'Test MS2', platform: 'N/A', lang: 'N/A', activation: 'None', type: 'Internal QA', support: 'N/A' } },
  // === IoT High End / Value - WC IDs 656-664 ===
  { slug: 'win-11-iot-2024-high-end', n: 'Win 11 IoT Ent LTSC 2024 High End', p: 160, c: '#8f00ff', d: 'High-end IoT device license - sticker delivery', specs: { version: 'Win 11 IoT Ent LTSC 2024', platform: 'IoT Device', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise IoT', support: 'Lifetime' } },
  { slug: 'win-11-iot-2024-value', n: 'Win 11 IoT Ent LTSC 2024 Value', p: 85, c: '#8f00ff', d: 'Value IoT device license - sticker delivery', specs: { version: 'Win 11 IoT Ent LTSC 2024', platform: 'IoT Device', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise IoT', support: 'Lifetime' } },
  { slug: 'win-10-iot-2021-high-end', n: 'Win 10 IoT Ent 2021 LTSC High End', p: 160, c: '#8f00ff', d: 'High-end IoT device license - sticker delivery', specs: { version: 'Win 10 IoT Ent LTSC 2021', platform: 'IoT Device', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise IoT', support: 'Lifetime' } },
  { slug: 'win-10-iot-2021-value', n: 'Win 10 IoT Ent 2021 LTSC Value', p: 85, c: '#8f00ff', d: 'Value IoT device license - sticker delivery', specs: { version: 'Win 10 IoT Ent LTSC 2021', platform: 'IoT Device', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise IoT', support: 'Lifetime' } },
  // === IoT MultiLang - WC IDs 660-662 ===
  { slug: 'win-11-iot-ml-high-end', n: 'Win 11 IoT Ent MultiLang High End', p: 160, c: '#8f00ff', d: 'MultiLang high-end IoT license - sticker delivery', specs: { version: 'Win 11 IoT Ent MultiLang', platform: 'IoT Device', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise IoT', support: 'Lifetime' } },
  { slug: 'win-11-iot-ml-value', n: 'Win 11 IoT Ent MultiLang Value', p: 85, c: '#8f00ff', d: 'MultiLang value IoT license - sticker delivery', specs: { version: 'Win 11 IoT Ent MultiLang', platform: 'IoT Device', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise IoT', support: 'Lifetime' } },
  { slug: 'win-11-iot-ml-entry', n: 'Win 11 IoT Ent MultiLang Entry', p: 45, c: '#8f00ff', d: 'MultiLang entry IoT license - sticker delivery', specs: { version: 'Win 11 IoT Ent MultiLang', platform: 'IoT Device', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise IoT', support: 'Lifetime' } },
  // === IoT 2019 High End / Value - WC IDs 663-664 ===
  { slug: 'win-10-iot-2019-high-end', n: 'Win 10 IoT Ent 2019 LTSC High End', p: 160, c: '#8f00ff', d: 'High-end IoT 2019 license - sticker delivery', specs: { version: 'Win 10 IoT Ent LTSC 2019', platform: 'IoT Device', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise IoT', support: 'Lifetime' } },
  { slug: 'win-10-iot-2019-value', n: 'Win 10 IoT Ent 2019 LTSC Value', p: 85, c: '#8f00ff', d: 'Value IoT 2019 license - sticker delivery', specs: { version: 'Win 10 IoT Ent LTSC 2019', platform: 'IoT Device', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise IoT', support: 'Lifetime' } },
  // === Server / SQL - WC IDs 665-669 ===
  { slug: 'win-svr-iot-2025', n: 'Win Svr IoT Std 2025 16 Core', p: 944, c: '#6d28d9', d: 'Server IoT 2025 license - sticker delivery', specs: { version: 'Win Svr IoT Std 2025', platform: 'Server', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise Server', support: 'Lifetime' } },
  { slug: 'win-svr-iot-2022', n: 'Win Svr IoT Std 2022 16 Core', p: 850, c: '#6d28d9', d: 'Server IoT 2022 license - sticker delivery', specs: { version: 'Win Svr IoT Std 2022', platform: 'Server', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise Server', support: 'Lifetime' } },
  { slug: 'win-svr-iot-2019', n: 'Win Svr IoT Std 2019 16 Core', p: 789, c: '#6d28d9', d: 'Server IoT 2019 license - sticker delivery', specs: { version: 'Win Svr IoT Std 2019', platform: 'Server', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise Server', support: 'Lifetime' } },
  { slug: 'sql-svr-2019-runtime', n: 'SQL Svr Std RUNTIME 2019 IoT', p: 189, c: '#6d28d9', d: 'SQL Server 2019 runtime license - sticker delivery', specs: { version: 'SQL Svr 2019 Runtime', platform: 'Server', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise SQL', support: 'Lifetime' } },
  { slug: 'sql-svr-2022-runtime', n: 'SQL Svr Std RUNTIME 2022 IoT', p: 229, c: '#6d28d9', d: 'SQL Server 2022 runtime license - sticker delivery', specs: { version: 'SQL Svr 2022 Runtime', platform: 'Server', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise SQL', support: 'Lifetime' } },
];

// === Bundles (audit P1-4, 2026-10-14; price = sum of components per user) ===
// Launch gate: production bundles stay hidden until the keystarter_key_pool is
// stocked with real bundle key pairs - staging flow validated 2026-10-14
// (order 1189 showed the email plugin allocates keys per product slug, so the
// bundle SKU needs its own pool entries before any real order ships).
// Flip BUNDLES_ENABLED to true + fill woo-ids PROD IDs on launch day.
export const BUNDLES_ENABLED = false;

const bundleProducts = [
  { slug: 'bundle-win11-office-2021', n: 'Windows 11 Pro + Office 2021 Pro Plus Bundle', p: 76, c: '#7c3aed', d: 'Two genuine keys, one order - email delivery', specs: { version: 'Windows 11 Pro + Office 2021 Pro Plus', platform: 'Windows PC', lang: 'Multi-language', activation: 'Digital License', type: 'Bundle (2 keys)', support: 'Lifetime' } },
  { slug: 'windows-11-pro-5pc', n: 'Windows 11 Pro OEM 5-PC Pack', p: 90, c: '#7c3aed', d: '5 activation keys in one order - email delivery', specs: { version: 'Windows 11 Pro', platform: 'PC / 64-bit', lang: 'Multi-language', activation: 'Digital License', type: 'Multi-PC Pack (5 keys)', support: 'Lifetime' } },
  { slug: 'office-2021-3pc', n: 'Office 2021 Professional Plus 3-PC Pack', p: 174, c: '#D83B01', d: '3 activation keys in one order - email delivery', specs: { version: 'Office 2021 Pro Plus', platform: 'Windows PC', lang: 'English', activation: 'Digital License', type: 'Multi-PC Pack (3 keys)', support: 'Lifetime' } },
];

export const products: Array<{ slug: string; [k: string]: any }> = BUNDLES_ENABLED
  ? [...baseProducts, ...bundleProducts]
  : baseProducts;
