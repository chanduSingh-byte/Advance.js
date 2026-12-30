function secondLargest(arr) {
    let largest = -Infinity;
    let second = -Infinity;

    for (let i = 0; i < arr.length; i++) {

        if (arr[i] > largest) {
            second = largest;
            largest = arr[i];
        } 
        else if (arr[i] > second && arr[i] < largest) {
            second = arr[i];
        }
    }

    return second === -Infinity ? null : second;
}

console.log(secondLargest([10, 50, 20, 80, 60]));
// 60

console.log(secondLargest([10, 10, 20, 20, 30]));
// 20

console.log(secondLargest([5, 5, 5]));
// null