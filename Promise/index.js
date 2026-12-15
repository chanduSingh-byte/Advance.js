class Student {

    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    checkResult = async () => {

        try {

            const result = await new Promise((resolve, reject) => {

                if (this.marks >= 40) {
                    resolve("Pass");
                } else {
                    reject(new Error("Fail"));
                }

            });

            console.log(`${this.name}: ${result}`);

        } catch (err) {

            console.log(`${this.name}: ${err.message}`);

        } finally {

            console.log("Result Checked");

        }

    }

}

const student1 = new Student("Chandan", 75);
const student2 = new Student("Rahul", 30);

student1.checkResult();
student2.checkResult();


// const age = 16;




// const proo = async () => {

//     try {
//         if (age >= 18) {
//             console.log("You Can Vote");
//         } else {
//             throw new Error("You Cannot Vote");
//         }

//     } catch (err) {
//         console.log(err.message);
//     }

// };

// proo();



// const balance = 5000;
// const withdrawAmount = 3000;

// const pro = new Promise((resolve, reject) => {

//     withdrawAmount <= balance
//         ? resolve(`Withdrawal Successful! Remaining Balance: ${balance - withdrawAmount}`)
//         : reject("Insufficient Balance!");

// });

// async function withdraw() {

//     try {
//         const result = await pro;
//         console.log(result);

//     } catch (error) {
//         console.log(error);

//     } finally {
//         console.log("Transaction Completed");
//     }

// }

// withdraw();
















// let isLoggedIn = false;
// const pro = new Promise(
//     (resolve, reject) => {

//         if (isLoggedIn === true){
//             resolve("Login Successfully!")
//         }else{
//             reject("Login Failed!")
//         }

//     }
// )

// pro.then(
//     (data)=>{
//         console.log(data)
//     }
// ).catch(
//     (err)=>{
//         console.log(err)
//     }
// ).finally(
//     ()=>{
//         console.log("Login Process")
//     }
// )