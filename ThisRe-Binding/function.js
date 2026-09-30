const user = {
  name: "Chandan",

  showName: function () {
    console.log("Outer this:", this.name);

    setTimeout(function () {
      console.log("Inner this:", this);
    }, 1000);
  },
};

user.showName();

const user1 = {
  name: "Chandan",

  showName: function () {
    console.log("Outer this:", this.name);

    setTimeout(() => {
      console.log("Inner this:", this.name);
    }, 1000);
  },
};


// user1.showName();
