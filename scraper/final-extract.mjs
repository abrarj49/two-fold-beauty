// Final comprehensive extraction from JS bundle — gets ALL data needed
import fs from 'fs';

const content = fs.readFileSync('output/main-bundle.js', 'utf8');

// ─── Extract complete arrays by finding balanced brackets ───
function extractArrayAt(pos) {
  let depth = 0;
  let i = pos;
  while (i < content.length && i - pos < 50000) {
    if (content[i] === '[') depth++;
    else if (content[i] === ']') { depth--; if (depth === 0) return content.substring(pos, i + 1); }
    i++;
  }
  return null;
}

// ─── Get all image asset references ───
const assetPattern = /(?:const\s+)?(\w+)="(\/assets\/[^"]+\.(?:webp|jpg|png|svg|mp4))"/g;
const assets = {};
let match;
while ((match = assetPattern.exec(content)) !== null) {
  assets[match[1]] = match[2];
}
console.log('=== IMAGE ASSETS ===');
console.log(JSON.stringify(assets, null, 2));

// ─── Extract testimonials ───
console.log('\n=== TESTIMONIALS ===');
// Search for testimonial data arrays
const testPatterns = [
  /\[{(?:name|author|client):"[^"]+",(?:rating|stars):\d/g,
  /{name:"([^"]+)",(?:rating|stars):(\d),(?:text|quote|review):"([^"]+)"/g,
];

// Look for testimonial section data
let tidx = content.indexOf('rating:5,text:');
if (tidx === -1) tidx = content.indexOf('rating:5,quote:');
if (tidx === -1) tidx = content.indexOf('stars:5');
if (tidx > 0) {
  let back = tidx;
  while (back > 0 && content[back] !== '[') back--;
  const arr = extractArrayAt(back);
  if (arr) console.log('Testimonial array:', arr.substring(0, 3000));
}

// Try another pattern - look for review text
const reviewIdx = content.indexOf('"I absolutely love');
if (reviewIdx > 0) {
  let back = reviewIdx;
  while (back > 0 && content[back] !== '[') back--;
  console.log('\nReview text found, context:', content.substring(back, back + 2000));
}

// ─── About page text ───
console.log('\n=== ABOUT PAGE TEXT ===');
let aboutIdx = content.indexOf('About Rora');
if (aboutIdx === -1) aboutIdx = content.indexOf('about Rora');
if (aboutIdx === -1) aboutIdx = content.indexOf('Our Story');
if (aboutIdx === -1) aboutIdx = content.indexOf('our story');
if (aboutIdx > 0) {
  console.log('About section:', content.substring(Math.max(0, aboutIdx - 200), aboutIdx + 1000));
}

// ─── Booking form fields ───  
console.log('\n=== BOOKING / CONTACT FORM ===');
let bookIdx = content.indexOf('Book on WhatsApp');
if (bookIdx > 0) {
  console.log('Booking CTA:', content.substring(Math.max(0, bookIdx - 100), bookIdx + 500));
}

// ─── Service page descriptions (full text for each category) ===
console.log('\n=== FULL SERVICE PAGE TEXT ===');
const servicePagePatterns = [
  { name: 'makeup', search: 'Professional Makeup Services in Dubai' },
  { name: 'hair', search: 'Professional Hair Styling in Dubai' },
  { name: 'henna', search: 'Professional Henna Services in Dubai' },
  { name: 'manicure', search: 'Manicure & Pedicure' },
  { name: 'waxing', search: 'Waxing & Threading' },
  { name: 'facial', search: 'Facial Treatments' },
  { name: 'kids', search: 'Kids Pamper' },
];

for (const sp of servicePagePatterns) {
  const idx = content.indexOf(`title:"${sp.search}`);
  if (idx > 0) {
    console.log(`\n--- ${sp.name} ---`);
    console.log(content.substring(idx, idx + 500));
  }
}

// ─── Hero section text ───
console.log('\n=== HERO TEXT ===');
const heroIdx = content.indexOf('Home Beauty');
if (heroIdx > 0) {
  console.log(content.substring(Math.max(0, heroIdx - 200), heroIdx + 500));
}

// ─── Check for areas served ───
console.log('\n=== AREAS SERVED (broader search) ===');
const dubaiareas = ['Dubai Marina', 'Palm Jumeirah', 'Downtown Dubai', 'Jumeirah', 'JBR', 'Business Bay', 'Al Barsha', 'Arabian Ranches', 'Dubai Hills', 'Springs', 'Meadows', 'Motor City', 'Silicon Oasis', 'JLT', 'DIFC', 'Deira', 'Bur Dubai', 'Mirdif'];
for (const area of dubaiareas) {
  const idx = content.indexOf(area);
  if (idx > 0) {
    console.log(`✓ ${area} found at ${idx}: ...${content.substring(Math.max(0,idx-30), idx+50)}...`);
  }
}

// Search for "anywhere in Dubai" or "all areas"
const anywhereIdx = content.indexOf('anywhere in Dubai');
if (anywhereIdx > 0) {
  console.log('\n"anywhere in Dubai":', content.substring(Math.max(0, anywhereIdx - 100), anywhereIdx + 200));
}

// ─── Check for manicure/pedicure detailed services (not just labels) ───
console.log('\n=== MANICURE PEDICURE DETAILED SERVICES ===');
const maniServices = ['Classic Manicure', 'Gel Manicure', 'Spa Pedicure', 'Gel Pedicure', 'Nail Art'];
for (const svc of maniServices) {
  const idx = content.indexOf(`name:"${svc}"`);
  if (idx > 0) {
    console.log(`\n${svc}:`, content.substring(idx, idx + 300));
  }
}

// ─── Waxing/threading detailed services ───
console.log('\n=== WAXING THREADING DETAILED SERVICES ===');
const waxServices = ['Full Body Wax', 'Bikini', 'Hollywood', 'Face Wax', 'Threading', 'Leg Wax', 'Arm Wax'];
for (const svc of waxServices) {
  const idx = content.indexOf(`name:"${svc}`);
  if (idx > 0) {
    console.log(`\n${svc}:`, content.substring(idx, idx + 300));
  }
}

// ─── Facial detailed services ───
console.log('\n=== FACIAL DETAILED SERVICES ===');
const facialServices = ['Hydrating Facial', 'Brightening Facial', 'Deep Cleansing', 'Anti-Aging', 'Event-Ready'];
for (const svc of facialServices) {
  const idx = content.indexOf(`name:"${svc}`);
  if (idx > 0) {
    console.log(`\n${svc}:`, content.substring(idx, idx + 300));
  }
}

// ─── Kids detailed services ===
console.log('\n=== KIDS DETAILED SERVICES ===');
const kidServices = ['Mini Manicure', 'Kids Makeup', 'Kids Facial', 'Princess', 'Party Package'];
for (const svc of kidServices) {
  const idx = content.indexOf(`name:"${svc}`);
  if (idx > 0) {
    console.log(`\n${svc}:`, content.substring(idx, idx + 300));
  }
}

// Save the asset map
fs.writeFileSync('output/asset-map.json', JSON.stringify(assets, null, 2));
console.log('\n\nSaved asset-map.json with', Object.keys(assets).length, 'assets');

