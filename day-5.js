// Inventory Management Calculator

// Product information

const inventory = [
  { name: "Laptop", stock: 15, price: 1000 },
  { name: "Keyboard", stock: 4, price: 50 },
  { name: "Mouse", stock: 2, price: 25 },
];
let totalInventoryValue = 0;
const discountPercentage = 10;
let totalDiscountedInventoryValue = 0;

// Function to display product information
const displayProduct = (name, price, quantity) => {
  console.log("===== PRODUCT INFORMATION =====");
  console.log(`Product: ${name}`);
  console.log(`Price: $${price}`);
  console.log(`Quantity: ${quantity}`);
};

// Function to calculate total inventory value
const calculateInventoryValue = (price, quantity) => {
  return price * quantity;
};

// Function to check stock status
const checkStockStatus = (quantity) => {
  if (quantity == 0) {
    return "Out of Stock";
  } else if (quantity > 0 && quantity <= 5) {
    return "Low Stock";
  } else {
    return "Stock Available";
  }
};

const calculateDiscount = (price, discountPercentage) => {
  const discountAmount = (price * discountPercentage) / 100;
  const discountedPrice = price - discountAmount;
  return discountedPrice;
};

for (const product of inventory) {
  const productName = product.name;
  const productPrice = product.price;
  const productQuantity = product.stock;

  // Function calls
  displayProduct(productName, productPrice, productQuantity);

  const totalValue = calculateInventoryValue(productPrice, productQuantity);
  totalInventoryValue += totalValue;

  const discountedPrice = calculateDiscount(productPrice, discountPercentage);
  const discountedTotal = discountedPrice * productQuantity;
  totalDiscountedInventoryValue += discountedTotal;
  const stockStatus = checkStockStatus(productQuantity);

  // Display final results
  console.log(`Total Inventory Value: $${totalValue}`);
  console.log(`Stock Status: ${stockStatus}`);
  console.log(`Discounted Price: $${discountedPrice}`);
}
console.log(`Total Inventory Value: $${totalInventoryValue}`);
console.log(
  `Total Discounted Inventory Value: $${totalDiscountedInventoryValue}`,
);
