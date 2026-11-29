const crypto = require("crypto");

const accessKey = process.env.MOMO_ACCESS_KEY || "YOUR_ACCESS_KEY_HERE";
const secretKey = process.env.MOMO_SECRET_KEY || "YOUR_MOMO_KEY_HERE";

// ⚠️ Dữ liệu phải khớp tuyệt đối với JSON bạn gửi trong Postman
const rawSignature =
  `accessKey=${accessKey}&amount=50000&extraData=&ipnUrl=https://webhook.site/b3088a6a-2d17-4f8d-a383-71389a6c600b&orderId=order1682200000000&orderInfo=pay with MoMo&partnerCode=MOMO&redirectUrl=https://webhook.site/b3088a6a-2d17-4f8d-a383-71389a6c600b&requestId=MOMO1682200000000&requestType=captureWallet`;

const signature = crypto
  .createHmac("sha256", secretKey)
  .update(rawSignature)
  .digest("hex");