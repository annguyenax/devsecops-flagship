const crypto = require("crypto");

// ⚠️ Dữ liệu phải khớp tuyệt đối với JSON bạn gửi trong Postman
const rawSignature = process.env.accessKey || "YOUR_ACCESS_KEY_HERE"


const secretKey = process.env.MOMO_SECRET_KEY || "YOUR_MOMO_KEY_HERE";

const signature = crypto
  .createHmac("sha256", secretKey)
  .update(rawSignature)
  .digest("hex");
