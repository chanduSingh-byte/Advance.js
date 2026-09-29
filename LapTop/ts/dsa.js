// // // // // // // // const arr = ["a", "b", "a", "c", "b", "a", "d"];

// // // // // // // // const out = {};

// // // // // // // // // Step 1: Count
// // // // // // // // for (let item of arr) {
// // // // // // // //   if (out[item]) {
// // // // // // // //     out[item]++;
// // // // // // // //   } else {
// // // // // // // //     out[item] = 1;
// // // // // // // //   }
// // // // // // // // }
// // // // // // // // console.log(out)

// // // // // // // // // Step 2: Sirf duplicate values rakho
// // // // // // // // for (let item in out) {
// // // // // // // //   if (out[item] === 1) {
// // // // // // // //     delete out[item];
// // // // // // // //   }
// // // // // // // // }

// // // // // // // // console.log(out);



















// // // // // // // // // const arr = ["apple", "banana", "apple", "orange", "banana", "apple"];

// // // // // // // // // const out = {};

// // // // // // // // // for (let item of arr) {
// // // // // // // // //     if (out[item]) {
// // // // // // // // //         out[item]++
// // // // // // // // //     } else {
// // // // // // // // //         out[item] = 1
// // // // // // // // //     }
// // // // // // // // // }

// // // // // // // // // console.log(out)










// // // // // // // // // const arr = [2, 3, 2, 5, 3, 2, 5, 7];

// // // // // // // // // const out = {};

// // // // // // // // // // Expected Output:
// // // // // // // // // // {
// // // // // // // // // //   2: 3,
// // // // // // // // // //   3: 2,
// // // // // // // // // //   5: 2,
// // // // // // // // // //   7: 1
// // // // // // // // // // }

// // // // // // // // // for (let item of arr){
// // // // // // // // //     if(out[item]){
// // // // // // // // //         out[item]++
// // // // // // // // //     }else{
// // // // // // // // //         out[item] = 1
// // // // // // // // //     }
// // // // // // // // // }


// // // // // // // // // console.log(out)









// // // // // // // // // // const arr = ["a", "b", "a", "c", "b", "a"];
// // // // // // // // // // const out = {

// // // // // // // // // // };

// // // // // // // // // // for (let value of arr) {
// // // // // // // // // //   if (out[value]) {
// // // // // // // // // //     out[value]++;
// // // // // // // // // //   } else {
// // // // // // // // // //     out[value] = 1;
// // // // // // // // // //   }
// // // // // // // // // // }

// // // // // // // // // // console.log(out);


// // // // // // // const users = [
// // // // // // //   { name: "Rahul", age: 25 },
// // // // // // //   { name: "Priya", age: 23 },
// // // // // // //   { name: "Amit", age: 28 }
// // // // // // // ];

// // // // // // // let index = 1;
// // // // // // // let key = "name";

// // // // // // // console.log(users[index][key]);



// // // // // // const users = [
// // // // // //     {
// // // // // //         name: "Rahul",
// // // // // //         details: {
// // // // // //             skills: ["JS", "React"],
// // // // // //             scores: [70, 85]
// // // // // //         }
// // // // // //     },
// // // // // //     {
// // // // // //         name: "Priya",
// // // // // //         details: {
// // // // // //             skills: ["Python", "Django"],
// // // // // //             scores: [90, 95]
// // // // // //         }
// // // // // //     },
// // // // // //     {
// // // // // //         name: "Amit",
// // // // // //         details: {
// // // // // //             skills: ["Node", "MongoDB"],
// // // // // //             scores: [80, 88]
// // // // // //         }
// // // // // //     }
// // // // // // ];

// // // // // // let userIndex = 1;
// // // // // // let objectKey = "details";
// // // // // // let arrayKey = "scores";
// // // // // // let arrayIndex = 1;

// // // // // // console.log(
// // // // // //     users[userIndex][objectKey][arrayKey][arrayIndex]
// // // // // // );



// // // // // const users = [
// // // // //   {
// // // // //     name: "Rahul",
// // // // //     marks: [45, 80, 65]
// // // // //   },
// // // // //   {
// // // // //     name: "Priya",
// // // // //     marks: [90, 55, 88]
// // // // //   },
// // // // //   {
// // // // //     name: "Amit",
// // // // //     marks: [35, 70, 40]
// // // // //   }
// // // // // ];

// // // // // const key = "marks";
// // // // // const result = [];

// // // // // for (let user of users) {
// // // // //   for (let mark of user[key]) {
// // // // //     console.log(mark)
// // // // //     if (mark >= 70) {
// // // // //       result.push({
// // // // //         name: user.name,
// // // // //         mark: mark
// // // // //       });
// // // // //     }
// // // // //   }
// // // // // }




// // // // // console.log(result);





















// // // // const products = [
// // // //   {
// // // //     name: "Laptop",
// // // //     details: {
// // // //       prices: [50000, 55000],
// // // //       stock: [5, 0]
// // // //     }
// // // //   },
// // // //   {
// // // //     name: "Mobile",
// // // //     details: {
// // // //       prices: [20000, 25000],
// // // //       stock: [0, 10]
// // // //     }
// // // //   },
// // // //   {
// // // //     name: "Tablet",
// // // //     details: {
// // // //       prices: [15000, 18000],
// // // //       stock: [3, 5]
// // // //     }
// // // //   }
// // // // ];

// // // // const detailKey = "details";
// // // // const stockKey = "stock";
// // // // const priceKey = "prices";

// // // // const result = [];

// // // // for (let product of products) {

// // // //   for (let i = 0; i < product[detailKey][stockKey].length; i++) {

// // // //     if (product[detailKey][stockKey][i] > 0) {

// // // //       result.push({
// // // //         name: product.name,
// // // //         price: product[detailKey][priceKey][i],
// // // //         stock: product[detailKey][stockKey][i]
// // // //       });


// // // //     }
// // // //   }
// // // // }

// // // // console.log(result);



// // // const arr = [2, 3, 2, 4, 3, 2];

// // // const out = {};



// // // for (let item of arr) {
// // //   if (item % 2 === 0) {
// // //     out[item] = (out[item] || 0) + 1;
// // //   }
// // // }

// // // console.log(out);
















// // const arr = [1, 2, 2, 3, 4, 4, 4, 5];

// // const out = {};

// // for (let item of arr) {
// //     console.log(out[item])
// //   if (out[item]) {
// //     out[item]++;
// //   } else if (item % 2 === 0) {
// //     out[item] = 1;
// //   }
// // }

// // console.log(out);





// const arr = [2, 4, 2, 6, 4, 2, 8];

// const out = {};

// for (let item of arr) {
//   if (out[item] && out[item] < 2) {
//     out[item]++;
//   } else if (!out[item]) {
//     out[item] = 1;
//   }
// }

// console.log(out);