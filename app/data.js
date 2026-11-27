// Twelve Black Friday finds, checked by hand on the morning of 2026-11-27.
// One row per deal: slug, name, shop, group, sale price, usual price, store
// link, the roundup the price was read from, our honest verdict and a note.
// Every price was confirmed at 09:10 UTC and moves during the day, so the
// finder tells shoppers to confirm at the store before buying. The verdict
// is one of three calls: "All-time low", "Strong" or "Good".

const ROWS = [
  ["airpods-pro-3", "Apple AirPods Pro 3", "Amazon", "Audio", 149, 249,
   "https://www.amazon.com/s?k=Apple+AirPods+Pro+3",
   "TradingView/Benzinga Black Friday tech deals, Nov 27",
   "All-time low", "Best price ever; $20 below the previous low."],
  ["hisense-65-h5r1", "Hisense 65-inch H5R1 4K Roku TV", "Walmart", "TV", 228, 398,
   "https://www.walmart.com/search?q=Hisense+65+H5R1+4K+Roku+TV",
   "TradingView/Benzinga Black Friday tech deals, Nov 27",
   "Strong", "43% off a 65-inch 4K set; the cheapest big TV on the board."],
  ["hp-omnibook-5", "HP OmniBook 5 14-inch OLED Touchscreen Laptop", "Best Buy", "Laptops", 449.99, 799.99,
   "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14+OLED",
   "TradingView/Benzinga Black Friday tech deals, Nov 27",
   "Strong", "$350 off; an OLED screen at a budget laptop price."],
  ["tcl-65", "TCL 65-inch 4K TV", "Best Buy", "TV", 229.99, 469.99,
   "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+4K+TV",
   "TradingView/Benzinga Black Friday tech deals, Nov 27",
   "Strong", "$240 off; same size class as the Hisense, $1.99 more."],
  ["sony-xm5", "Sony WH-1000XM5 Noise-Canceling Headphones", "Best Buy", "Audio", 169, 398,
   "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5",
   "TradingView/Benzinga Black Friday tech deals, Nov 27",
   "Strong", "Flagship noise canceling, $229 off; the headphone pick."],
  ["macbook-air-m5", "Apple MacBook Air 13-inch (M5)", "Best Buy", "Laptops", 1049, 1299,
   "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+MacBook+Air+13-inch",
   "TradingView/Benzinga Black Friday tech deals, Nov 27",
   "Good", "$250 off the current model; not the deepest cut on the board."],
  ["galaxy-s26-fe", "Samsung Galaxy S26 FE", "Best Buy", "Phones", 499.99, 699.99,
   "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+Galaxy+S26+FE",
   "TradingView/Benzinga Black Friday tech deals, Nov 27",
   "Good", "$200 off; solid, but the AirPods and TVs save more."],
  ["dyson-v9", "Dyson V9 Motorbar Cordless Vacuum", "Amazon", "Home", 270, 600,
   "https://www.amazon.com/s?k=Dyson+V9+Motorbar+Cordless+Vacuum",
   "CNN Underscored, Amazon Black Friday deals, Nov 27",
   "All-time low", "55% off; matches the lowest price ever for this vacuum."],
  ["beats-studio-pro", "Beats Studio Pro Headphones", "Walmart", "Audio", 99, 299,
   "https://www.walmart.com/search?q=Beats+Studio+Pro+headphones",
   "TradingView/Benzinga Black Friday tech deals, Nov 27",
   "Strong", "67% off; the cheapest good over-ear on the board."],
  ["kindle-paperwhite", "Amazon Kindle Paperwhite", "Target", "E-readers", 129.99, 199.99,
   "https://www.target.com/s?searchTerm=Kindle+Paperwhite",
   "TradingView/Benzinga Black Friday tech deals, Nov 27",
   "Good", "$70 off; a real cut, but the smallest saving here."],
  ["airtag-2", "Apple AirTag 2 (single)", "Amazon", "Accessories", 18, 29,
   "https://www.amazon.com/s?k=Apple+AirTag+2",
   "CNN Underscored, best Black Friday deals, Nov 27",
   "All-time low", "Cheapest ever for the new tracker; buy the 4-pack if you need more."],
  ["apple-watch-s12", "Apple Watch Series 12", "Amazon", "Wearables", 299, 399,
   "https://www.amazon.com/s?k=Apple+Watch+Series+12",
   "CNN Underscored, Amazon Black Friday deals, Nov 27",
   "Strong", "$100 off the newest watch; a new low price."],
];

const CHECKED_AT = "2026-11-27T09:10:00Z";
const FIELDS = ["id", "title", "store", "category", "price", "was", "url", "source", "verdict", "note"];

export const deals = ROWS.map((row) => {
  if (row.length !== FIELDS.length) throw new Error(`deal row has ${row.length} fields, expected ${FIELDS.length}: ${row[0]}`);
  const d = { checked: CHECKED_AT };
  for (let i = 0; i < FIELDS.length; i++) d[FIELDS[i]] = row[i];
  return d;
});
