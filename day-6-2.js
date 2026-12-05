const inventory = [
  { name: "Laptop", stock: 15, price: 1000 },
  { name: "Keyboard", stock: 4, price: 50 },
  { name: "Mouse", stock: 2, price: 25 },
];

let totalStock = 0;

inventory.forEach((product) => {
  totalStock += product.stock;
  console.log(`Product: ${product.name}`);
  console.log(`Stock: ${product.stock}`);
  console.log(`Price: $${product.price}`);
  console.log("----------------------");
});

console.log(`Total Stock: ${totalStock}`);
