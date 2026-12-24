// delivery.js - ... khinkali delivery
// rules: ... მიტანა უფასო იქნება წევრებისთვის და მათთვის ვისი შეკვეთის ჯამიც მეტი იქნება 50 ზე

// data
const orderTotal = 50;
const distanceKm = 7;
const isMember = false;

// calculation
const baseFee = 2;
const perKmFee = 0.5;
const  calculatedFee = baceFee = distanceKm * perKmFee;

// decision
let deliveryFee;
let statusText;

if (isMember || orderTotal >=50) {
    deliveryFee = 0;
    statusText = "უფასოა";
} else {
    deliveryFee = calculateedFee;
    statusText = `ღირს ${deliveryFee} ლარი`;
}

// result
console.log(`შეკვეთა : ${orderTotal} ლარი, მანძილი : ${distanceKm} კმ, წევრი: ${isMember ? "დიახ" : "არა"} - მიტანა ${statusText}.`);

// შეცდომა: სინტაქს ერორი ამომივარდა, რადგან წერტილ-მძიმე გამომრჩა; შევასწორე და სწორად დაბეჭდა.
