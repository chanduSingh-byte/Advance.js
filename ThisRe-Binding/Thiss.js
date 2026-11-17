// const user = {
//     name: "Chandan",

//     showName() {
//         console.log(this.name);
//     }
// };

// user.showName();


const user = {
    name: "Chandan",

    showName() {
        console.log(this.name);
    }
};

const fn = user.showName();

fn();