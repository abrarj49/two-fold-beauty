// Download all images from rorabeauty.ae using the asset map
import fs from 'fs/promises';
import path from 'path';

const BASE = 'https://rorabeauty.ae';
const MEDIA_DIR = 'output/media';

const assets = {
  "luxury_bridal_makeup_application_hero": "/assets/luxury_bridal_makeup_application_hero-B9PJK-Ow.webp",
  "close_up_editorial": "/assets/Close-up%20editorial%20bd-B97JVptw.webp",
  "nails_manicure_pedicure_hero": "/assets/nails_manicure_pedicure_hero-Cshhy5ix.webp",
  "waxing_home_service_hero": "/assets/waxing_home_service_hero-DMe5QhaF.webp",
  "facial_treatment_home_spa_hero": "/assets/facial_treatment_home_spa_hero-Fi8FJPk4.webp",
  "kids_beauty_pamper_hero": "/assets/kids_beauty_pamper_hero-DwwLpgHx.webp",
  "client_testimonial_portrait_one": "/assets/client_testimonial_portrait_one-Q2RqYToa.webp",
  "bridal_client_testimonial_portrait": "/assets/bridal_client_testimonial_portrait-CYOLeAbU.webp",
  "party_makeup_client_testimonial": "/assets/party_makeup_client_testimonial-DUYFHLX_.webp",
  "glamorous_bridal_makeup_portfolio": "/assets/glamorous_bridal_makeup_portfolio-BXDY8Izp.webp",
  "natural_makeup_portfolio_shot": "/assets/natural_makeup_portfolio_shot-XKm2gHs-.webp",
  "bridal_updo_hairstyle_portfolio": "/assets/bridal_updo_hairstyle_portfolio-CmVh3k0n.webp",
  "indian_bridal_henna_portfolio": "/assets/indian_bridal_henna_portfolio-DpGzJ_U0.webp",
  "dramatic_party_makeup": "/assets/dramatic_party_makeup-BS8Ow1c-.webp",
  "makeup_service_close_up_shot": "/assets/makeup_service_close-up_shot-jIqdGnoU.webp",
  "bridal_hair_styling_updo": "/assets/bridal_hair_styling_updo--QuUGsYa.webp",
  "arabic_bridal_henna_design": "/assets/arabic_bridal_henna_design-BqFlKnf8.webp",
  "rose_gold_bridal_portfolio": "/assets/rose_gold_bridal_portfolio-BF81Dqq2.webp",
  "gold_party_makeup_portfolio": "/assets/gold_party_makeup_portfolio-KLHe-_ie.webp",
  "curls_hairstyle_portfolio_shot": "/assets/curls_hairstyle_portfolio_shot-DaY_uBma.webp",
  "minimal_henna_design_portfolio": "/assets/minimal_henna_design_portfolio-CCRVIE6e.webp",
  "henna_feet_design_portfolio": "/assets/henna_feet_design_portfolio-BN-s698b.webp",
  "bridal_makeup_with_gold_details": "/assets/bridal_makeup_with_gold_details-Cq_9XK_6.webp",
  "elaborate_bridal_hairstyle": "/assets/elaborate_bridal_hairstyle-Cpv-2ryD.webp",
  "intricate_arabic_henna_design": "/assets/intricate_arabic_henna_design-BpHAqo-6.webp",
  "natural_elegant_bridal_makeup": "/assets/natural_elegant_bridal_makeup-DLG00-LI.webp",
  "owner_rowda_sultan_portrait": "/assets/owner_rowda_sultan_portrait-C2baePpe.webp",
  "party_makeup_transformation_comparison": "/assets/party_makeup_transformation_comparison-BdydWNIA.webp",
  "salon_ambiance_interior_shot": "/assets/salon_ambiance_interior_shot-BX9ErWb3.webp",
  "side_profile_glitter_makeup": "/assets/side_profile_glitter_makeup-DDPM0nFy.webp",
  "favicon": "/favicon.png",
  "luxury_bridal_hero_400": "/assets/generated_images/luxury_bridal_makeup_application_hero.webp",
};

const manifest = {};

async function downloadFile(name, assetPath) {
  const url = BASE + assetPath;
  const ext = path.extname(assetPath.split('?')[0]) || '.webp';
  const localName = name + ext;
  const localPath = path.join(MEDIA_DIR, localName);
  
  try {
    const response = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0' },
      signal: AbortSignal.timeout(30000),
    });
    
    if (!response.ok) {
      console.log(`❌ ${name}: ${response.status}`);
      return;
    }
    
    const buffer = Buffer.from(await response.arrayBuffer());
    await fs.writeFile(localPath, buffer);
    
    manifest[name] = {
      originalUrl: url,
      localPath: `media/${localName}`,
      size: buffer.length,
      sizeKB: Math.round(buffer.length / 1024),
    };
    
    console.log(`✅ ${name} (${Math.round(buffer.length/1024)}KB)`);
  } catch (err) {
    console.log(`❌ ${name}: ${err.message}`);
  }
}

async function main() {
  await fs.mkdir(MEDIA_DIR, { recursive: true });
  
  console.log(`Downloading ${Object.keys(assets).length} assets from ${BASE}...\n`);
  
  // Download in batches of 5
  const entries = Object.entries(assets);
  for (let i = 0; i < entries.length; i += 5) {
    const batch = entries.slice(i, i + 5);
    await Promise.all(batch.map(([name, path]) => downloadFile(name, path)));
  }
  
  // Save manifest
  await fs.writeFile('output/media-manifest.json', JSON.stringify(manifest, null, 2));
  
  console.log(`\n\nDone! Downloaded ${Object.keys(manifest).length}/${Object.keys(assets).length} files.`);
  console.log(`Total size: ${Object.values(manifest).reduce((sum, m) => sum + m.size, 0) / (1024*1024)} MB`);
}

main().catch(console.error);

