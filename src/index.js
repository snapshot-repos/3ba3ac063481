function greet() {
  return "hello from the not-typescript boundary fixture";
}

console.log(greet());

module.exports = { greet };
