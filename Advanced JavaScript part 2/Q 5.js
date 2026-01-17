Array.prototype.customIncludes = function (element) {
  for (let i = 0; i < this.length; i++) {
    if (this[i] === element) {
      return true;
    }
  }
  return false;
};

// Test
const numbers = [1, 2, 3, 4, 5];

console.log(numbers.customIncludes(3)); // true
console.log(numbers.customIncludes(10)); // false
