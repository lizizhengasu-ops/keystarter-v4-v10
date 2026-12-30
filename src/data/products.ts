const baseProducts = [
  // === OEM Direct (Official Microsoft) - WC IDs 652-655 ===
  { slug: 'windows-11-pro-official', n: 'Windows 11 Pro OEM Key Official', p: 0, c: '#1E3A5F', d: 'Official Microsoft order - screenshot delivery', specs: { version: 'Windows 11 Pro', platform: 'PC / 64-bit', lang: 'Multi-language', activation: 'Digital License', type: 'Microsoft Direct OEM', support: 'See lifecycle' } },
  { slug: 'windows-10-pro-official', n: 'Windows 10 Pro OEM Key Official', p: 0, c: '#7fba00', d: 'Official Microsoft order - screenshot delivery', specs: { version: 'Windows 10 Pro', platform: 'PC / 64-bit', lang: 'Multi-language', activation: 'Digital License', type: 'Microsoft Direct OEM', support: 'See lifecycle' } },
  { slug: 'windows-11-home-official', n: 'Windows 11 Home OEM Key Official', p: 0, c: '#00a4ef', d: 'Official Microsoft order - screenshot delivery', specs: { version: 'Windows 11 Home', platform: 'PC / 64-bit', lang: 'Multi-language', activation: 'Digital License', type: 'Microsoft Direct OEM', support: 'See lifecycle' } },
  { slug: 'windows-10-home-official', n: 'Windows 10 Home OEM Key Official', p: 0, c: '#00a4ef', d: 'Official Microsoft order - screenshot delivery', specs: { version: 'Windows 10 Home', platform: 'PC / 64-bit', lang: 'Multi-language', activation: 'Digital License', type: 'Microsoft Direct OEM', support: 'See lifecycle' } },
  // === OEM Special Price - WC IDs 629-634 ===
  { slug: 'windows-11-pro', n: 'Windows 11 Pro OEM Key', p: 0, c: '#1E3A5F', d: 'Special price - email delivery', specs: { version: 'Windows 11 Pro', platform: 'PC / 64-bit', lang: 'Multi-language', activation: 'Digital License', type: 'OEM', support: 'See lifecycle' } },
  { slug: 'windows-10-pro', n: 'Windows 10 Pro OEM Key', p: 0, c: '#7fba00', d: 'Special price - email delivery', specs: { version: 'Windows 10 Pro', platform: 'PC / 64-bit', lang: 'Multi-language', activation: 'Digital License', type: 'OEM', support: 'See lifecycle' } },
  { slug: 'windows-11-home', n: 'Windows 11 Home OEM Key', p: 0, c: '#00a4ef', d: 'Special price - email delivery', specs: { version: 'Windows 11 Home', platform: 'PC / 64-bit', lang: 'Multi-language', activation: 'Digital License', type: 'OEM', support: 'See lifecycle' } },
  { slug: 'windows-10-home', n: 'Windows 10 Home OEM Key', p: 0, c: '#00a4ef', d: 'Special price - email delivery', specs: { version: 'Windows 10 Home', platform: 'PC / 64-bit', lang: 'Multi-language', activation: 'Digital License', type: 'OEM', support: 'See lifecycle' } },
  { slug: 'office-2019-pro-plus', n: 'Office 2019 Professional Plus', p: 0, c: '#D83B01', d: '1 Device - lifetime license', specs: { version: 'Office 2019 Pro Plus', platform: 'Windows PC', lang: 'English', activation: 'Digital License', type: 'Perpetual License', support: 'See lifecycle' } },
  { slug: 'office-2021-pro-plus', n: 'Office 2021 Professional Plus', p: 0, c: '#D83B01', d: '1 Device - latest classic Office', specs: { version: 'Office 2021 Pro Plus', platform: 'Windows PC', lang: 'English', activation: 'Digital License', type: 'Perpetual License', support: 'See lifecycle' } },
  // === IoT Entry - WC IDs 637, 643, 646 ===
  { slug: 'win-11-iot-2024-entry', n: 'Win 11 IoT Ent LTSC 2024 Entry', p: 0, c: '#3D7AB8', d: 'IoT device license - sticker delivery', specs: { version: 'Win 11 IoT Ent LTSC 2024', platform: 'IoT Device', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise IoT', support: 'See lifecycle' } },
  { slug: 'win-10-iot-2021-entry', n: 'Win 10 IoT Ent 2021 LTSC Entry', p: 0, c: '#3D7AB8', d: 'IoT device license - sticker delivery', specs: { version: 'Win 10 IoT Ent LTSC 2021', platform: 'IoT Device', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise IoT', support: 'See lifecycle' } },
  { slug: 'win-10-iot-2019-entry', n: 'Win 10 IoT Ent 2019 LTSC Entry', p: 0, c: '#3D7AB8', d: 'IoT device license - sticker delivery', specs: { version: 'Win 10 IoT Ent LTSC 2019', platform: 'IoT Device', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise IoT', support: 'See lifecycle' } },
  // === IoT High End / Value - WC IDs 656-664 ===
  { slug: 'win-11-iot-2024-high-end', n: 'Win 11 IoT Ent LTSC 2024 High End', p: 0, c: '#3D7AB8', d: 'High-end IoT device license - sticker delivery', specs: { version: 'Win 11 IoT Ent LTSC 2024', platform: 'IoT Device', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise IoT', support: 'See lifecycle' } },
  { slug: 'win-11-iot-2024-value', n: 'Win 11 IoT Ent LTSC 2024 Value', p: 0, c: '#3D7AB8', d: 'Value IoT device license - sticker delivery', specs: { version: 'Win 11 IoT Ent LTSC 2024', platform: 'IoT Device', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise IoT', support: 'See lifecycle' } },
  { slug: 'win-10-iot-2021-high-end', n: 'Win 10 IoT Ent 2021 LTSC High End', p: 0, c: '#3D7AB8', d: 'High-end IoT device license - sticker delivery', specs: { version: 'Win 10 IoT Ent LTSC 2021', platform: 'IoT Device', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise IoT', support: 'See lifecycle' } },
  { slug: 'win-10-iot-2021-value', n: 'Win 10 IoT Ent 2021 LTSC Value', p: 0, c: '#3D7AB8', d: 'Value IoT device license - sticker delivery', specs: { version: 'Win 10 IoT Ent LTSC 2021', platform: 'IoT Device', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise IoT', support: 'See lifecycle' } },
  // === IoT MultiLang - WC IDs 660-662 ===
  { slug: 'win-11-iot-ml-high-end', n: 'Win 11 IoT Ent MultiLang High End', p: 0, c: '#3D7AB8', d: 'MultiLang high-end IoT license - sticker delivery', specs: { version: 'Win 11 IoT Ent MultiLang', platform: 'IoT Device', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise IoT', support: 'See lifecycle' } },
  { slug: 'win-11-iot-ml-value', n: 'Win 11 IoT Ent MultiLang Value', p: 0, c: '#3D7AB8', d: 'MultiLang value IoT license - sticker delivery', specs: { version: 'Win 11 IoT Ent MultiLang', platform: 'IoT Device', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise IoT', support: 'See lifecycle' } },
  { slug: 'win-11-iot-ml-entry', n: 'Win 11 IoT Ent MultiLang Entry', p: 0, c: '#3D7AB8', d: 'MultiLang entry IoT license - sticker delivery', specs: { version: 'Win 11 IoT Ent MultiLang', platform: 'IoT Device', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise IoT', support: 'See lifecycle' } },
  // === IoT 2019 High End / Value - WC IDs 663-664 ===
  { slug: 'win-10-iot-2019-high-end', n: 'Win 10 IoT Ent 2019 LTSC High End', p: 0, c: '#3D7AB8', d: 'High-end IoT 2019 license - sticker delivery', specs: { version: 'Win 10 IoT Ent LTSC 2019', platform: 'IoT Device', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise IoT', support: 'See lifecycle' } },
  { slug: 'win-10-iot-2019-value', n: 'Win 10 IoT Ent 2019 LTSC Value', p: 0, c: '#3D7AB8', d: 'Value IoT 2019 license - sticker delivery', specs: { version: 'Win 10 IoT Ent LTSC 2019', platform: 'IoT Device', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise IoT', support: 'See lifecycle' } },
  // === Server / SQL - WC IDs 665-669 ===
  { slug: 'win-svr-iot-2025', n: 'Win Svr IoT Std 2025 16 Core', p: 0, c: '#152A47', d: 'Server IoT 2025 license - sticker delivery', specs: { version: 'Win Svr IoT Std 2025', platform: 'Server', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise Server', support: 'See lifecycle' } },
  { slug: 'win-svr-iot-2022', n: 'Win Svr IoT Std 2022 16 Core', p: 0, c: '#152A47', d: 'Server IoT 2022 license - sticker delivery', specs: { version: 'Win Svr IoT Std 2022', platform: 'Server', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise Server', support: 'See lifecycle' } },
  { slug: 'win-svr-iot-2019', n: 'Win Svr IoT Std 2019 16 Core', p: 0, c: '#152A47', d: 'Server IoT 2019 license - sticker delivery', specs: { version: 'Win Svr IoT Std 2019', platform: 'Server', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise Server', support: 'See lifecycle' } },
  { slug: 'sql-svr-2019-runtime', n: 'SQL Svr Std RUNTIME 2019 IoT', p: 0, c: '#152A47', d: 'SQL Server 2019 runtime license - sticker delivery', specs: { version: 'SQL Svr 2019 Runtime', platform: 'Server', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise SQL', support: 'See lifecycle' } },
  { slug: 'sql-svr-2022-runtime', n: 'SQL Svr Std RUNTIME 2022 IoT', p: 0, c: '#152A47', d: 'SQL Server 2022 runtime license - sticker delivery', specs: { version: 'SQL Svr 2022 Runtime', platform: 'Server', lang: 'Multi-language', activation: 'Digital License', type: 'Enterprise SQL', support: 'See lifecycle' } },
];

// === Bundles (audit P1-4, 2026-10-14; price = sum of components per user) ===
// LIVE since 2026-10-14: bundle fulfillment draws keys from component pools
// (ks-auto-keys + email-api bundle-draw logic, staging order 1190 verified).
// BUNDLES_ENABLED flipped true at production launch 2026-10-14.
export const BUNDLES_ENABLED = true;

const bundleProducts = [
  { slug: 'bundle-win11-office-2021', n: 'Windows 11 Pro + Office 2021 Pro Plus Bundle', p: 0, c: '#1E3A5F', d: 'Two genuine keys, one order - email delivery', specs: { version: 'Windows 11 Pro + Office 2021 Pro Plus', platform: 'Windows PC', lang: 'Multi-language', activation: 'Digital License', type: 'Bundle (2 keys)', support: 'See lifecycle' } },
  { slug: 'windows-11-pro-5pc', n: 'Windows 11 Pro OEM 5-PC Pack', p: 0, c: '#1E3A5F', d: '5 activation keys in one order - email delivery', specs: { version: 'Windows 11 Pro', platform: 'PC / 64-bit', lang: 'Multi-language', activation: 'Digital License', type: 'Multi-PC Pack (5 keys)', support: 'See lifecycle' } },
  { slug: 'office-2021-3pc', n: 'Office 2021 Professional Plus 3-PC Pack', p: 0, c: '#D83B01', d: '3 activation keys in one order - email delivery', specs: { version: 'Office 2021 Pro Plus', platform: 'Windows PC', lang: 'English', activation: 'Digital License', type: 'Multi-PC Pack (3 keys)', support: 'See lifecycle' } },
];

export const products: Array<{ slug: string; [k: string]: any }> = BUNDLES_ENABLED
  ? [...baseProducts, ...bundleProducts]
  : baseProducts;
