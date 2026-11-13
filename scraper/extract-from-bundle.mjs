// Quick extractor — reads the JS bundle and extracts service/pricing data
import fs from 'fs';

const content = fs.readFileSync('output/main-bundle.js', 'utf8');

// Find all AED price mentions with context
const pricePattern = /AED\s*[\d,.]+|[\d,.]+\s*AED/gi;
const prices = content.match(pricePattern) || [];
console.log('=== PRICES FOUND ===');
console.log([...new Set(prices)].join('\n'));

// Find service-like data structures
// Look for arrays of objects with name/price/description
console.log('\n=== SEARCHING FOR SERVICE DATA ARRAYS ===');

// Search for common patterns in React data
const servicePatterns = [
  /name:"([^"]+)",\s*(?:slug|price|description|duration)/gi,
  /"name":"([^"]+)"/gi,
  /title:"([^"]+)".*?(?:price|AED)/gi,
];

for (const pattern of servicePatterns) {
  const matches = content.match(pattern)?.slice(0, 50);
  if (matches) {
    console.log(`\nPattern: ${pattern}`);
    matches.forEach(m => console.log('  ', m.substring(0, 150)));
  }
}

// Look for pricing page data
console.log('\n=== PRICING PAGE CONTEXT ===');
let pricingIdx = content.indexOf('Pricing');
while (pricingIdx !== -1 && pricingIdx < content.length) {
  const context = content.substring(pricingIdx, pricingIdx + 300);
  if (context.includes('AED') || context.includes('price')) {
    console.log(context.substring(0, 300));
    console.log('---');
  }
  pricingIdx = content.indexOf('Pricing', pricingIdx + 1);
  if (pricingIdx - content.indexOf('Pricing') > 200000) break;
}

// Look for the service categories and their services
console.log('\n=== SERVICE CATEGORY SECTIONS ===');
const cats = ['makeup', 'hair', 'henna', 'manicure', 'pedicure', 'waxing', 'threading', 'facial', 'kids', 'package'];
for (const cat of cats) {
  const idx = content.indexOf(`"${cat}"`);
  if (idx > 0) {
    console.log(`\n--- ${cat} at ${idx} ---`);
    console.log(content.substring(Math.max(0, idx - 100), idx + 500));
  }
}

// Find data arrays (look for [{...},{}] patterns with service-like data)
console.log('\n=== LOOKING FOR LARGE DATA ARRAYS ===');
const arrayStarts = [];
for (let i = 0; i < content.length - 10; i++) {
  if (content[i] === '[' && content[i+1] === '{') {
    // Check if it's a service-like array
    const snippet = content.substring(i, i + 500);
    if (snippet.match(/name|title|price|service|category/i)) {
      arrayStarts.push(i);
      console.log(`\nArray at position ${i}:`);
      console.log(snippet.substring(0, 500));
      console.log('...');
    }
  }
}

// Instagram/social links
console.log('\n=== SOCIAL LINKS ===');
const socialPattern = /(?:instagram|facebook|tiktok|youtube|snapchat)\.com\/[^"'\s)]+/gi;
const socials = content.match(socialPattern) || [];
[...new Set(socials)].forEach(s => console.log(s));

// Areas served
console.log('\n=== AREAS ===');
const areaIdx = content.indexOf('areas');
if (areaIdx > 0) {
  console.log(content.substring(areaIdx, areaIdx + 500));
}

