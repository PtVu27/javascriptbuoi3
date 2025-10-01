function kiemTraChanLe() {
  const input = prompt("Nhập một số nguyên:");
  
  const number = parseInt(input, 10);
  
  let result = number % 2 === 0 ? "Chẵn" : "Lẻ";
  console.log(result);
  alert(`${number} là số ${result}`);
}
kiemTraChanLe();