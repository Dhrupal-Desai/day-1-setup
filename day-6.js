// DAY 6 - INVENTORY ANALYSIS SYSTEM

// Inventory data
const inventory = [
  { name: "Laptop", stock: 15, price: 1000 },
  { name: "Keyboard", stock: 4, price: 50 },
  { name: "Mouse", stock: 2, price: 25 },
  { name: "Monitor", stock: 10, price: 300 },
  { name: "Headphones", stock: 3, price: 80 },
  { name: "Printer", stock: 8, price: 200 },
];

// 1. Display all products
console.log("===== ALL INVENTORY PRODUCTS =====");

inventory.forEach((product, index) => {
  console.log(`${index + 1}. ${product.name} - Stock: ${product.stock}`);
});

// 2. Get all product names
const productNames = inventory.map((product) => product.name);

console.log("\n===== PRODUCT NAMES =====");
console.log(productNames);

// 3. Find low-stock products
const lowStockProducts = inventory.filter((product) => product.stock <= 5);

console.log("\n===== LOW STOCK PRODUCTS =====");

lowStockProducts.forEach((product) => {
  console.log(`${product.name}: ${product.stock} units`);
});

// 4. Find a specific product
const selectedProduct = inventory.find((product) => product.name === "Laptop");

console.log("\n===== SEARCH PRODUCT =====");
console.log(selectedProduct);

// 5. Calculate total inventory value
const totalInventoryValue = inventory.reduce((total, product) => {
  return total + product.stock * product.price;
}, 0);

console.log("\n===== INVENTORY SUMMARY =====");
console.log(`Total Products: ${inventory.length}`);
console.log(`Low Stock Items: ${lowStockProducts.length}`);
console.log(`Total Inventory Value: $${totalInventoryValue}`);
