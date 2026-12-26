// 9. Module: import
import { greet } from "./module.js";
// import cho phép file khác sử dụng hàm greet từ module.js. Khi import, cần đặt tên đúng với tên đã export.
// greet("Alice") sẽ trả về "Hello, Alice!"

console.log(greet("Alice")); // Hello, Alice!
