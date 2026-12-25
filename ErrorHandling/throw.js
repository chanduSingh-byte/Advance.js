function checkAge(age) {
    if (age < 18) {
        throw new Error("Age must be 18 or above");
    }

    return "Access Granted";
}

try {
    console.log(checkAge(15));
} catch (error) {
    console.log("Error:", error.message);
}











// function checkAge(age) {
//     if (age < 18) {
//         throw new Error("You are not eligible");
//     }

//     return "You are eligible";
// }

// console.log(checkAge(15));