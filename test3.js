const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
const carPrices = [
  { name: "Small Car", price: 45 },
  { name: "Sedan", price: 60 },
  { name: "SUV", price: 85 },
  { name: "Luxury Car", price: 120 },
  { name: "Van", price: 100 }
];
const servicePrices = {
  gps: 10,
  childSeat: 8,
  insurance: 15
};
let carQuantities = [];
let rentalDays;
let gpsYesNo, childSeatYesNo, insuranceYesNo;
let vehicleTotal, serviceTotal, discount, finalAmount;
function calculateVehicleCost() {
  vehicleTotal = 0;
  for (let i = 0; i < carPrices.length; i++) {
    vehicleTotal += carQuantities[i] * carPrices[i].price * rentalDays;
  }
}
function calculateServiceCost() {
  serviceTotal = gpsYesNo * servicePrices.gps
    + childSeatYesNo * servicePrices.childSeat
    + insuranceYesNo * servicePrices.insurance;
}
function applyDiscount() {
  if (vehicleTotal >= 300) {
    discount = 30;
  } else {
    discount = 0;
  }
  finalAmount = vehicleTotal + serviceTotal - discount;
}
function printReceipt() {
  console.log("\n===== CITYDRIVE RENTAL RECEIPT =====");
  for (let i = 0; i < carPrices.length; i++) {
    const lineCost = carQuantities[i] * carPrices[i].price * rentalDays;
    console.log(`${carPrices[i].name}: ${carQuantities[i]} x $${carPrices[i].price} x ${rentalDays} days = $${lineCost}`);
  }
  console.log("\nAdditional Services:");
  console.log(`GPS Navigation: $${gpsYesNo * servicePrices.gps}`);
  console.log(`Child Seat: $${childSeatYesNo * servicePrices.childSeat}`);
  console.log(`Insurance: $${insuranceYesNo * servicePrices.insurance}`);
  console.log("-----------------------------------");
  console.log(`Vehicle rental total: $${vehicleTotal}`);
  console.log(`Additional services: $${serviceTotal}`);
  console.log(`Discount: $${discount}`);
  console.log(`Final amount: $${finalAmount}`);
  console.log("-----------------------------------");
}
function getValidPayment() {
  rl.question("Enter payment amount: $", (payInput) => {
    const payment = Number(payInput);
    if (isNaN(payment) || payment < 0) {
      console.log("Invalid payment, please enter a positive number.");
      getValidPayment();
    } else if (payment < finalAmount) {
      console.log(`Insufficient payment. You still need $${(finalAmount - payment).toFixed(2)} more.`);
      getValidPayment();
    } else {
      const change = payment - finalAmount;
      console.log(`Payment received: $${payment}`);
      console.log(`Change: $${change}`);
      console.log("\nThank you for choosing CityDrive!");
      rl.close();
    }
  });
}
function askCarCount(index) {
  if (index >= carPrices.length) {
    rl.question("How many days do you want to rent? ", (dayInput) => {
      rentalDays = Number(dayInput);
      if (isNaN(rentalDays) || rentalDays <= 0) {
        console.log("Invalid days, please enter a positive number.");
        rl.close();
        return;
      }
      rl.question("Do you want GPS Navigation? (1=Yes, 0=No): ", (g) => {
        gpsYesNo = Number(g);
        rl.question("Do you want Child Seat? (1=Yes, 0=No): ", (c) => {
          childSeatYesNo = Number(c);
          rl.question("Do you want Insurance? (1=Yes, 0=No): ", (i) => {
            insuranceYesNo = Number(i);
            calculateVehicleCost();
            calculateServiceCost();
            applyDiscount();
            printReceipt();
            getValidPayment();
          });
        });
      });
    });
    return;
  }
  rl.question(`How many ${carPrices[index].name}? `, (answer) => {
    const num = Number(answer);
    if (isNaN(num) || num < 0) {
      console.log("Invalid number, set to 0.");
      carQuantities.push(0);
    } else {
      carQuantities.push(num);
    }
    askCarCount(index + 1);
  });
}
askCarCount(0);