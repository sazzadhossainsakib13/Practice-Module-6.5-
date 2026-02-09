const numbers = [10, 3, 15, 1, 20, 7, 5, 18, 2, 11, 4, 9, 6, 13, 19, 8, 12, 14, 16, 17];
const sorted = [];
for (let i = 1; i <= 20; i++) {
  const found = numbers.filter(num => num == i);
  if (found.length > 0) {
    sorted.push(i);
  }
}
console.log(sorted);