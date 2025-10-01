let year = prompt("Nhập năm cần kiểm tra:");

let result = (year <= 0 || isNaN(year))
  ? "Vui lòng nhập năm > 0!"
  : (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)
      ? year + " là năm nhuận"
      : year + " không phải năm nhuận");

console.log(result);