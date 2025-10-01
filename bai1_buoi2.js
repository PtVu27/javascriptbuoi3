    let price = parseFloat(prompt("Nhập giá sản phẩm: "));
    let quantity = parseInt(prompt("Nhập số lượng: "));
    let total = price * quantity;
    total -= total * 0.1; 
    total += total * 0.05; 
    console.log("Tổng tiền phải trả là: " + total);