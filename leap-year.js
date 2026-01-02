function isLeapYear(y) {
  if (y % 4 === 0) {
    if (y % 100 === 0) {
      if (y % 400 === 0) {
        return y + " is a leap year."
      } else {
        return y + " is not a leap year."
      }
    } else {
      return y + " is a leap year."
    }
  } else {
    return y + " is not a leap year."
  }
}
let year = 1900;
let result = isLeapYear(year);
console.log(result);
console.log(isLeapYear(2024));
console.log(isLeapYear(1700));

