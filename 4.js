let year = 2026;
if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0) {
  console.log(year + " leep year");
} else {
  console.log(year + " not a leep year");
}