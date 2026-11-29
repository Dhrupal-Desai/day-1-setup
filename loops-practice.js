// Inventory products
const inventory = [
  { name: "Laptop", stock: 15 },
  { name: "Keyboard", stock: 4 },
  { name: "Mouse", stock: 2 },
  { name: "Monitor", stock: 10 },
  { name: "Headphones", stock: 3 },
  { name: "Printer", stock: 8 },
  { name: "Webcam", stock: 1 },
];

// Low stock limit
const lowStockLimit = 10;

let lowStockCount = 0;

// Display inventory
console.log("===== INVENTORY STOCK CHECKER =====");

for (const product of inventory) {
  console.log(`${product.name}: ${product.stock} units`);

  if (product.stock <= lowStockLimit) {
    console.log(`WARNING: ${product.name} has low stock!`);
    lowStockCount++;
  }
}
const normalStockCount = inventory.length - lowStockCount;

console.log("===== STOCK CHECK COMPLETED =====");

console.log(`Total low-stock products: ${lowStockCount}`);

console.log(`Total products: ${inventory.length}`);
console.log(`Low-stock products: ${lowStockCount}`);
console.log(`Normal-stock products: ${normalStockCount}`);
