function reverseArray(arr) {
    let left = 0;
    let right = arr.length - 1;

    while (left < right) {
        let temp = arr[left];

        arr[left] = arr[right];
        arr[right] = temp;

        console.log("left",left)
        console.log("right",right)

        left++;
        right--;
        console.log("------")
        console.log("left",left)
        console.log("right",right)
    }

    return arr;
}

console.log(reverseArray([10, 20, 30, 40, 50]));
// Output: [50, 40, 30, 20, 10]






// function reverseString(str) {
//     let result = "";

//     for (let i = str.length - 1; i >= 0; i--) {
//         result += str[i];
//     }

//     return result;
// }

// console.log(reverseString("javascript"));
// // Output: tpircsavaj