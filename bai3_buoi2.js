 let weight = prompt("Nhập cân nặng (kg):");
 let height = prompt("Nhập chiều cao (m):");
 let bmi = weight / (height * height);
 let result = (bmi < 18.5) ? "Nghiện":
              ( bmi < 25)? "heo thì": "chuppy";
 console.log(`Chỉ số BMI của bạn là ${bmi}, bạn thuộc loại: ${result}`);