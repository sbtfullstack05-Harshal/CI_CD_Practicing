const { add, subtract } = require('./math');
const { login } = require("./auth");

console.log(login("admin", "1234"));
console.log(login("admin", "wrong"));
console.log('2 + 3 =', add(2, 3));
console.log('10 - 4 =', subtract(10, 4));
