const username = prompt("Nhập username:");
const password = prompt("Nhập password:");

  let result = (username === "admin" && password === "123")
    ? "Đăng nhập thành công"
    : "Sai tài khoản hoặc mật khẩu";
  console.log(result);