const users = [
    {
        name: "Rahul",
        email: "rahul@gmail.com",
        password: "12345"
    },
    {
        name: "Amit",
        email: "amit@gmail.com",
        password: "abc123"
    },
    {
        name: "Priya",
        email: "priya@gmail.com",
        password: "pass789"
    }
];

const login = (email, password) => {

    const findd = users.find(
        (d) => email === d.email && password === d.password
    )



    let count = 0;
    const stop = 100;

    if (findd) {
        const interval = setInterval(() => {
            count++;

            console.log("Login Successfully", count);

            if (count === stop) {
                clearInterval(interval);
                console.log("Stop SucessFully",count)
            }
        }, 100);
    } else {
        console.log("Invalid");
    }
}


login("amit@gmail.com", "abc123");