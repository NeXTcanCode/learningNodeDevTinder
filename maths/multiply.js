let variable_name = require("./variable");

console.log(variable_name);
function multiply(a, b) {
  return variable_name.a * variable_name.b;
}

module.exports = multiply;
