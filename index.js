// Soal 1 = shallow copy
const user = {
  name: "Eka",
  hobbies: ["running", "gaming"]
};

const copyUser = {...user}

copyUser.hobbies.push("anjing")

console.log(user);


// SOAL 2 — Reference Trap (jebakan non-primitive)
const a = [1, 2, 3];
const b = [...a];

b.push(5);

console.log(a);


// SOAL 3 — Deep Clone (structuredClone)
const order = {
  id: 1,
  items: [
    { name: "Nasi Goreng", qty: 1 },
    { name: "Es Teh", qty: 2 }
  ]
};

const newOrder = structuredClone(order);
newOrder.items[0].qty = 10
console.log(order);
