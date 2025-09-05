const productName = "ATV";

const costPerUnit = 3500
const basePrice = 4200
const discountRate = .10
const salesTaxRate = 0.07
const fixedMonthlyCosts = 1500


const discountedPrice =  basePrice * (1 - discountRate);
const finalPriceWithTax =  discountedPrice * (1 + salesTaxRate);
const profitPerUnit =  finalPriceWithTax - costPerUnit;
const breakEvenUnits =  Math.ceil(fixedMonthlyCosts / profitPerUnit);
const isProfitablePerUnit =  profitPerUnit > 0;

console.log("product: " + productName) ;
console.log("Discounted price (before tax) : $" + discountedPrice.toFixed(2));
console.log("final price with Tax: $"+ finalPriceWithTax.toFixed(2)); 
console.log("profit per unit: $"+ profitPerUnit.toFixed(2)); 
console.log("brea-even units: "+ breakEvenUnits);
console.log ("profit per unit? " + isProfitablePerUnit); 
