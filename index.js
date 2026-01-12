console.log("Sept25-LV2/ Week 6 -Asynchrony/ Day 4/ (10 Exercises) Assignment");
console.log();

console.log ("1. Multiply by 10 (.map)");
const nums1 = [1, 2, 3];
const multiplied = nums1.map(num => num * 10);
console.log(multiplied);
console.log();

console.log("(2.) Short Names (< 5 letters) (.filter)");
const names = ["James", "Ada", "Lily", "Alberto"];
const shortNames = names.filter(name => name.length < 5);
console.log(shortNames);
console.log();

console.log("(3.) Log Everything (.forEach)");
const nums2 = [7, 42, 108, 224];
nums2.forEach(num => {
  console.log(`${num} - logged in terminal`);
});
console.log();

console.log("(4.) Uppercased (.map)");
const words = ["wild", "wild", "west"];
const uppercased = words.map(word => word.toUpperCase());
console.log(uppercased);
console.log();

console.log("(5.) Even Only (.filter)");
const nums3 = [1, 2, 3, 4, 5, 6];
const evens = nums3.filter(num => num % 2 === 0);
console.log(evens);
console.log();

console.log("(6.) Price Tags (.map)");
const prices = [5, 10];
const priceTags = prices.map(price => price.toFixed(2));
console.log(priceTags);
console.log();

console.log("(7.) Search for 'A' (.filter)");
const names2 = ["Alice", "Bob", "Andrew", "Lily", "Amanda"];
const startsWithA = names2.filter(name => name.startsWith("A"));
console.log(startsWithA);
console.log();

console.log("(8.) Server Logs (.forEach)");
const statusCodes = [200, 404, 500];
statusCodes.forEach(code => {
  console.log(`Status received: ${code}`);
});
console.log();

console.log("(9.) Half Price (.map)");
const fullPrices = [100, 50, 25];
const halfPrice = fullPrices.map(price => price * 0.5);
console.log(halfPrice);
console.log();

console.log("(10.) Passing Grade (> 65) (.filter)");
const scores = [55, 60, 88, 92, 40];
const passingScores = scores.filter(score => score > 65);
console.log(passingScores);
console.log();
