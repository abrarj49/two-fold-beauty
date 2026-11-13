// Deep extraction of all service data from the JS bundle
import fs from 'fs';

const content = fs.readFileSync('output/main-bundle.js', 'utf8');

// Extract specific large arrays by position
const positions = [
  { name: 'service-categories-overview', pos: 316274, desc: 'Service categories with descriptions' },
  { name: 'makeup-services', pos: 328129, desc: 'Makeup services detail' },
  { name: 'hair-services', pos: 334235, desc: 'Hair styling services' },
  { name: 'henna-services', pos: 340201, desc: 'Henna services' },
  { name: 'portfolio-items', pos: 348855, desc: 'Portfolio/gallery items' },
  { name: 'packages', pos: 364697, desc: 'Pricing packages' },
  { name: 'faq', pos: 369877, desc: 'FAQ data' },
  { name: 'quick-services', pos: 306526, desc: 'Quick service labels' },
];

function extractArray(startPos) {
  let depth = 0;
  let i = startPos;
  let started = false;
  
  while (i < content.length) {
    if (content[i] === '[') {
      depth++;
      started = true;
    } else if (content[i] === ']') {
      depth--;
      if (started && depth === 0) {
        return content.substring(startPos, i + 1);
      }
    }
    i++;
    if (i - startPos > 50000) break; // safety
  }
  return content.substring(startPos, startPos + 5000);
}

const extracted = {};

for (const entry of positions) {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`${entry.name}: ${entry.desc}`);
  console.log('='.repeat(60));
  
  const raw = extractArray(entry.pos);
  console.log(raw.substring(0, 2000));
  if (raw.length > 2000) console.log(`\n... (${raw.length} chars total)`);
  
  extracted[entry.name] = raw;
}

// Now extract the full service pages data
// Search for patterns like: services/makeup route data
console.log('\n\n' + '='.repeat(60));
console.log('SEARCHING FOR MANICURE/PEDICURE AND WAXING DATA');
console.log('='.repeat(60));

// Find manicure data
let maniIdx = content.indexOf('Manicure & Pedicure",description:');
if (maniIdx === -1) maniIdx = content.indexOf('Manicure & Pedicure","description"');
if (maniIdx === -1) maniIdx = content.indexOf('manicure-pedicure');
if (maniIdx > 0) {
  // Go back to find the start of the array
  let searchBack = maniIdx;
  while (searchBack > 0 && content[searchBack] !== '[') searchBack--;
  const arr = extractArray(searchBack);
  console.log('\nManicure data:');
  console.log(arr.substring(0, 3000));
}

// Find waxing data
let waxIdx = content.indexOf('name:"Full Body Waxing"');
if (waxIdx === -1) waxIdx = content.indexOf('name:"Face Waxing"');
if (waxIdx === -1) waxIdx = content.indexOf('Waxing & Threading",description:"Professional');
if (waxIdx > 0) {
  let searchBack = waxIdx;
  while (searchBack > 0 && content[searchBack] !== '[') searchBack--;
  const arr = extractArray(searchBack);
  console.log('\nWaxing data:');
  console.log(arr.substring(0, 3000));
}

// Find facial data
let facialIdx = content.indexOf('name:"Deep Cleansing Facial"');
if (facialIdx === -1) facialIdx = content.indexOf('name:"Hydrating Facial"');
if (facialIdx === -1) facialIdx = content.indexOf('Facial Treatments",description:"Customized');
if (facialIdx > 0) {
  let searchBack = facialIdx;
  while (searchBack > 0 && content[searchBack] !== '[') searchBack--;
  const arr = extractArray(searchBack);
  console.log('\nFacial data:');
  console.log(arr.substring(0, 3000));
}

// Find kids data
let kidsIdx = content.indexOf('name:"Mini Manicure"');
if (kidsIdx === -1) kidsIdx = content.indexOf('name:"Kids Makeup"');
if (kidsIdx === -1) kidsIdx = content.indexOf('Kids Pamper');
if (kidsIdx > 0) {
  let searchBack = kidsIdx;
  while (searchBack > 0 && content[searchBack] !== '[') searchBack--;
  const arr = extractArray(searchBack);
  console.log('\nKids data:');
  console.log(arr.substring(0, 3000));
}

// Find testimonials
let testIdx = content.indexOf('testimonial');
console.log('\n\nTESTIMONIAL search:');
while (testIdx > 0 && testIdx < content.length) {
  const ctx = content.substring(testIdx, testIdx + 200);
  if (ctx.includes('"') && (ctx.includes('name') || ctx.includes('text') || ctx.includes('quote'))) {
    console.log('At', testIdx, ':', ctx.substring(0, 200));
    console.log('---');
  }
  testIdx = content.indexOf('testimonial', testIdx + 1);
  if (!testIdx || testIdx < 0) break;
}

// Working hours
console.log('\n\nWORKING HOURS search:');
const hoursPatterns = ['working hours', 'Working Hours', 'business hours', 'availability', 'AM', 'PM', '9:00', '10:00', 'Saturday', 'Sunday', 'Monday'];
for (const pat of hoursPatterns) {
  let idx = content.indexOf(pat);
  if (idx > 0) {
    console.log(`"${pat}" found at ${idx}:`, content.substring(Math.max(0, idx-50), idx + 200));
    console.log('---');
  }
}

// Areas served
console.log('\n\nAREAS SERVED search:');
const areaPatterns = ['Marina', 'Downtown', 'Palm', 'JBR', 'Business Bay', 'Springs', 'Meadows', 'Arabian Ranches', 'Dubai Hills', 'Motor City', 'Dubai Silicon', 'JLT', 'DIFC', 'Al Barsha'];
for (const area of areaPatterns) {
  const idx = content.indexOf(area);
  if (idx > 0) {
    console.log(`${area} found at ${idx}`);
  }
}

// Save all extracted raw text
fs.writeFileSync('output/extracted-raw.json', JSON.stringify(extracted, null, 2));
console.log('\n\nSaved extracted-raw.json');

