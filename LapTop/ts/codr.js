function filterPremiumContent(movies, userProfile) {
    let watchedPremiumTitles = [];

    for (let i = 0; i < movies.length; i++) {
        let movie = movies[i];
        console.log(movie.isPremium)

        // कंडीशन 1: क्या मूवी प्रीमियम है और यूजर के पास प्रीमियम सब्सक्रिप्शन है?
        if (movie.isPremium && userProfile.subscriptionType === "Premium") {
            
            // कंडीशन 2: क्या यूजर की उम्र मूवी की मिनिमम एज रेटिंग से ज्यादा या बराबर है?
            if (userProfile.age >= movie.minAge) {
                watchedPremiumTitles.push(movie.title);
            }
        } 
        // कंडीशन 3: अगर मूवी प्रीमियम नहीं है (फ्री है)
        else if (!movie.isPremium) {
            
            // लेकिन अगर मूवी की मिनिमम एज रेटिंग 18+ है, तो यूजर की उम्र कम से कम 18 होनी चाहिए
            if (movie.minAge === 18 && userProfile.age < 18) {
                // यूजर अंडरएज है, इसलिए कुछ नहीं करेंगे (Skip)
            } else {
                watchedPremiumTitles.push(movie.title);
            }
        }
    }

    // return (!movie.isPremium);
   
}

// यूजर की प्रोफाइल (User Profile)
const currentUser = {
    name: "Rohit",
    age: 17,
    subscriptionType: "Premium"
};

// उपलब्ध मूवीज की लिस्ट (Movies List)
const movieCatalog = [
    { title: "Stranger Things", isPremium: true, minAge: 16 },
    { title: "The Boys", isPremium: true, minAge: 18 },
    { title: "Wednesday", isPremium: false, minAge: 13 },
    { title: "Squid Game", isPremium: false, minAge: 18 }
];

console.log(filterPremiumContent(movieCatalog, currentUser));










// function calculateDeliveryFees(orders, rules) {
//     let totalDeliveryPayout = 0;

//     // स्टेप 1: सिर्फ उन ऑर्डर्स को फ़िल्टर करें जो डिलीवर हो चुके हैं
//     let successfulOrders = orders.filter(function(order) {
//         return order.status === "delivered";
//     });

//     // स्टेप 2: फ़िल्टर किए गए ऑर्डर्स पर कैलकुलेशन करें
//     for (let i = 0; i < successfulOrders.length; i++) {
//         let currentOrder = successfulOrders[i];

//         if (currentOrder.distanceKM > rules.maxStandardDistance) {
//             // स्टैंडर्ड फीस + एक्स्ट्रा दूरी का चार्ज
//             let extraKM = currentOrder.distanceKM - rules.maxStandardDistance;
//             totalDeliveryPayout += rules.standardFee + (extraKM * rules.extraFeePerKM);
//         } else {
//             // सिर्फ स्टैंडर्ड फीस
//             totalDeliveryPayout += rules.standardFee;
//         }

//         // स्टेप 3: अगर आर्डर में टिप (Tip) शामिल है
//         if (currentOrder.hasTip) {
//             totalDeliveryPayout += 50; 
//         }
//     }

//     return totalDeliveryPayout;
// }

// // डिलीवरी के नियम (Rules)
// const deliveryRules = {
//     standardFee: 40,
//     maxStandardDistance: 5, // 5 KM तक स्टैंडर्ड फीस लगेगी
//     extraFeePerKM: 10       // 5 KM के बाद हर 1 KM का 10 रुपया एक्स्टRA
// };

// // ऑर्डर्स की लिस्ट (Orders List)
// const activeOrders = [
//     { id: 101, distanceKM: 4, status: "delivered", hasTip: false },
//     { id: 102, distanceKM: 8, status: "delivered", hasTip: true },
//     { id: 103, distanceKM: 6, status: "cancelled", hasTip: false },
//     { id: 104, distanceKM: 7, status: "delivered", hasTip: false }
// ];

// console.log(calculateDeliveryFees(activeOrders, deliveryRules));

// // stander fee = 40 +70+50+60 = 220

// //2 
// // 40+(2*10)