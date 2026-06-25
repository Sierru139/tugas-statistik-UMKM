const fs = require('fs');

const categories = ['Makanan', 'Minuman', 'Snack', 'Produk Lokal'];
const products = {
  'Makanan': ['Nasi Goreng', 'Mie Ayam', 'Sate Ayam', 'Ayam Penyet'],
  'Minuman': ['Es Teh Manis', 'Es Jeruk', 'Kopi Susu', 'Jus Mangga'],
  'Snack': ['Keripik Singkong', 'Kacang Atom', 'Pisang Goreng', 'Tahu Isi'],
  'Produk Lokal': ['Kain Tenun', 'Kerajinan Kayu', 'Batik Tulis', 'Gantungan Kunci']
};

const prices = {
  'Nasi Goreng': 25000, 'Mie Ayam': 20000, 'Sate Ayam': 30000, 'Ayam Penyet': 28000,
  'Es Teh Manis': 5000, 'Es Jeruk': 8000, 'Kopi Susu': 15000, 'Jus Mangga': 12000,
  'Keripik Singkong': 10000, 'Kacang Atom': 8000, 'Pisang Goreng': 5000, 'Tahu Isi': 5000,
  'Kain Tenun': 150000, 'Kerajinan Kayu': 75000, 'Batik Tulis': 200000, 'Gantungan Kunci': 15000
};

const data = [];
let idCounter = 1;

// Generate data for 60 days
const startDate = new Date('2024-03-01');

for (let i = 0; i < 60; i++) {
  const currentDate = new Date(startDate);
  currentDate.setDate(currentDate.getDate() + i);
  const dateStr = currentDate.toISOString().split('T')[0];
  
  // Weekend effect: more sales on weekends
  const isWeekend = currentDate.getDay() === 0 || currentDate.getDay() === 6;
  const numTransactions = isWeekend ? Math.floor(Math.random() * 15) + 10 : Math.floor(Math.random() * 8) + 5;
  
  for (let j = 0; j < numTransactions; j++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const productList = products[category];
    const product = productList[Math.floor(Math.random() * productList.length)];
    const price = prices[product];
    
    // Quantity logic (random 1 to 5)
    const quantity = Math.floor(Math.random() * 5) + 1;
    const revenue = quantity * price;
    
    data.push({
      id: idCounter++,
      date: dateStr,
      productName: product,
      category: category,
      quantitySold: quantity,
      unitPrice: price,
      revenue: revenue
    });
  }
}

// Sort by date just in case
data.sort((a, b) => new Date(a.date) - new Date(b.date));

// Ensure directory exists
if (!fs.existsSync('./src/data')) {
  fs.mkdirSync('./src/data', { recursive: true });
}

fs.writeFileSync('./src/data/salesData.json', JSON.stringify(data, null, 2));
console.log('Generated salesData.json with ' + data.length + ' records.');
