const products = ["Laptop", "Keyboard", "Mouse", "Monitor", "Printer"];

console.log("===== PRODUCT INVENTORY =====");

// 1. Display the first product
console.log("First product:", products[0]);
// 2. Display the last product
console.log("Last product:", products[products.length - 1]);
// 3. Display the total number of products
console.log("Total products:", products.length);
// 4. Add "Headphones" to the end
products.push("Headphones");
console.log("Products after adding Headphones:", products);

// 5. Remove the first product
products.shift();
console.log("Products after removing the first:", products);

// 6. Check whether "Mouse" exists
const mouseExists = products.includes("Mouse");
console.log("Does Mouse exist?", mouseExists);

// 7. Find the index of "Monitor"
const monitorIndex = products.indexOf("Monitor");
console.log("Index of Monitor:", monitorIndex);

// 8. Display all products separated by commas
console.log("All products:", products.join(", "));
