const user = {
  name: "Chandan",

  showName() {
    console.log(this.name);
  },
};

user.showName(); // Chandan

//  Normal Function
const user1 = {
  name: "Chandan",

  showName: function () {
    console.log(this.name);
  },
};

user1.showName(); // Chandan

const user2 = {
  name: "Chandan",

  showName: () => {
    console.log(this.name);
  },
};

user2.showName(); // undefined
