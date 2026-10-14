const a = { name: "A" };
const b = { name: "B" };

function show(x) {
  console.log(this.name, x);
}

const fn = show.bind(a, 10);

fn.call(b, 20);
show.apply(b, [30]);
show.call(a, 40);
