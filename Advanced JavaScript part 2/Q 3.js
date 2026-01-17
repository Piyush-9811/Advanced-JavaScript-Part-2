const Calculator = {
  result: 0,

  add(num) {
    this.result += num;
    return this;
  },

  subtract(num) {
    this.result -= num;
    return this;
  },

  multiply(num) {
    this.result *= num;
    return this;
  },

  divide(num) {
    this.result /= num;
    return this;
  },

  showResult() {
    console.log("Result:", this.result);
    return this;
  }
};

// Method chaining
Calculator.add(10).subtract(2).multiply(3).divide(4).showResult();
