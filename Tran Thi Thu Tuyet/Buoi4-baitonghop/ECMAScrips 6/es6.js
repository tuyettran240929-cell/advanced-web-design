// Mỗi ví dụ đặt trong một khối { } để không bị trùng tên biến

console.log("--- 1. Hằng số (const) ---");
{
  const PI = 3.14159;
  try {    // thử đặt đoạn code có thê gây lỗi trong khối try
    PI = 3.14; // Không được gán lại hằng số(const)
  } catch (error) { // bắt lỗi nếu có
    console.log("Lỗi:", error.message); // Lỗi: Assignment to constant variable.
  }
  console.log(PI); // 3.14159
}

console.log("--- 2. Phạm vi khối (let & const) ---");
{
  if (true) { // đièu kiện luôn đúng để minh họa phạm vi khối
    let x = 10; // x chỉ tồn tại trong khối if
    console.log(x); // 10
  }
  try {
    console.log(x); // x chỉ tồn tại trong khối if
  } catch (error) {
    console.log("Lỗi:", error.message); // Lỗi: x is not defined
  }
}

console.log("--- 3. Arrow function ---");
{
  const add = (a, b) => a + b; // cách viết ngắn gọn của hàm   function add(a, b) { return a + b; }
  console.log(add(5, 3)); // 8
}

console.log("--- 4. Rest & Spread ---");
{
  function sum(...numbers) { // tạo hàm tên sum nhận vào một số lượng tham số không xác định vào numbers dưới dạng mảng
    return numbers.reduce((acc, num) => acc + num, 0); // mảng.reduce(cách_gộp, giá_trị_ban_đầu)
    // numbers.reduce(function (acc, num) { return acc + num; }, 0);
  }
  console.log(sum(1, 2, 3, 4)); // 10

  const arr1 = [1, 2, 3]; // tạo mảng arr1
  const arr2 = [...arr1, 4, 5]; // tạo mảng arr2 bằng cách sao chép các phần tử của arr1 và thêm 4, 5 vào cuối
  console.log(arr2); // [1, 2, 3, 4, 5]
}

console.log("--- 5. Template literal ---");
{
  const name = "Alice"; // tạo biến name với giá trị "Alice"
  const greeting = `Hello, ${name}!`;  // sử dụng template literal để tạo chuỗi greeting với giá trị "Hello, Alice!"
  //const greeting = "Hello, " + name + "!";
  console.log(greeting); // Hello, Alice!
}

console.log("--- 6. Literal mở rộng ---");
console.log(0b1010); // 10 (nhị phân) //1×8 + 0×4 + 1×2 + 0×1 = 10
console.log(0o52); // 42 (bát phân)   // 5×8 + 2×1 = 42
console.log(0x2a); // 42 (thập lục phân) // 2×16 + 10×1 = 42

console.log("--- 7. Thuộc tính object rút gọn ---");
{
  const name = "John";
  const age = 25;
  const person = { name, age };
  //const person = { name: name, age: age }; // cách viết dài hơn
  console.log(person); 
  // console.log(person.name); // John
}

console.log("--- 8. Destructuring ---");
{
  const user = { name: "Alice", age: 30 }; // tạo object user với 2 thuộc tính name và age
  //const name = user.name;  // cách cũ 2 dòng
  //const age = user.age;
  const { name, age } = user; // cách mới 1 dòng, rút gọn từ object user
  console.log(name); // Alice
  console.log(age); // 30
}
