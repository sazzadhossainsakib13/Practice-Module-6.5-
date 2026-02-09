function monthlySavings(allPayments, livingCost) {
  if (!Array.isArray(allPayments)) {
    return "invalid input";
  }

  if (typeof livingCost !== "number") {
    return "invalid input";
  }
  let income = 0;
  for (let i = 0; i < allPayments.length; i++) {
    let payment = allPayments[i];
    if (payment >= 3000) {
      payment = payment - payment * 0.2;
    }
    income += payment;
  }
  const save = income - livingCost;
  if (save >= 0) {
    return save;
  } else {
    return "earn more";
  }
}
// console.log(monthlySavings([1000, 2000, 3000], 5400));
// console.log(monthlySavings([1000, 2000, 2500], 5000));
// console.log(monthlySavings([900, 2700, 3400], 10000));
// console.log(monthlySavings(100, [900, 2700, 3400]));
