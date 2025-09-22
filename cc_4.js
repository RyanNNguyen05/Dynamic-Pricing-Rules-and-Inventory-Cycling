let products = [
    {name: "Xbox", category: "electronics", price: 59.99, inventory: 17},
    {name: "Iphone charger", category: "electronics", price: 25.99, inventory: 12},
    {name: "Hoodie", category: "apparel", price: 79.99, inventory: 8},
    {name: "Wagyu", category: "groceries", price: 59.99, inventory: 11},
    {name: "grill", category: "household", price: 59.99, inventory: 9},
];

for (let product of products) {
    switch (product.category) {
        case "electronics":
            product.price = product.price * 0.8; // 20% off
            break;
        case "apparel":
            product.price = product.price * 0.85; // 15% off
            break;
        case "groceries":
        case "household":
            product.price = product.price * 0.9; // 10% off
            break;
        default:
            product.price = product.price * 1; // 0% off            
    }
}

let customerType = "student";
let subtotal = 0;
for (let product of products) {
    subtotal += product.price;
}

let extraDiscount;
if (customerType === "student") {extraDiscount = 0.05; }
else if (customerType === "senior") {extraDiscount = 0.07; }
else {extraDiscount = 0; }
// Apply extra discount to subtotal

for (let i = 1; i <= 3; i++) {
    let subtotal = 0;
    for (let product of products) {
    if (product.inventory > 0) {
        subtotal += product.price; 
        product.inventory--;
    }
}

let finalTotal = subtotal * (1 - extraDiscount);
console.log(`customer ${i}: $${finalTotal.toFixed(2)}`);
}

let productToInspect = products[0];

console.log("Step 6: for...in key/value pairs:");
for (let key in productToInspect) {
    console.log(`${key}: ${productToInspect[key]}`);
}

let anotherProduct = products[1];

console.log("Step 7: Object.entries() with destructuring:");
for (let [key, value] of Object.entries(anotherProduct)) {
    console.log(`${key}: ${value}`);
}