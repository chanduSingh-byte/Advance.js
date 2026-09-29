const User = {
    name: "Chandan",
    Age: 25,
    show(){
        console.log("Hello")
        console.log(this);
    }
}

User.show()


// console.log("Hello Js")

// const student = {
//     Name: "chandan",
//     age: 24,
//     getData() {
//         console.log(student.age)
//         console.log(`hello ${this.Name} & Age is ${this.age}`)
//         setTimeout(
//             function () {
//                 console.log(this)
//             }
//         )
//         setTimeout(
//             () => {
//                 console.log(this)
//             }
//         )
//     },
//     arror: () => {
//         console.log(student.Name, '||', student.age)
//     }
// }

// student.getData()
// student.arror()


// const user = {
//     name: "Chandan",

//     arrow: () => {
//         console.log(this.name);
//     }
// };

// user.arrow();