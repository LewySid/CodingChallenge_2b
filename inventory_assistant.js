// Step 1: Create and Initialize Varibales

const itemName = "TieFighter";
const unitCost = 3.25;
let currentStock = 120;
let targetStock = 200;
let reorderLevel = 100;
let weeklyDemand = 30;
let supplierLeadTimeWeeks = 1;

// Step 2: Calculate Inventory Metrics

const weeksOfCover = weeklyDemand > 0 ? currentStock / weeklyDemand : Infinity;
const stockDeficit = Math.max(0, targetStock - currentStock);
const reorderQuantity = (currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks) ? Math.ceil(stockDeficit) : 0;
const estimatedReorderCost = reorderQuantity * unitCost;
const reorderNow = currentStock <= reorderLevel || weeksOfCover < supplierLeadTimeWeeks;

// Step 3: Print to Console

console.log(`Item Name: ${itemName}`);
console.log(`Weeks of Cover:${weeksOfCover.toFixed(2)}`);
console.log(`Reorder Now?: ${reorderNow ? "Yes" : "No"}`);
console.log(`Recommended Reorder Quantity: ${reorderQuantity}`);





