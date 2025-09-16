const express = require("express");
const route = express.Router();

// Gọi services để render các trang giao diện
const services = require("../services/render");

// Gọi controller để xử lý CRUD
const controller = require("../controller/controller");

// Middleware kiểm tra dữ liệu đầu vào
const validateDrug = require("../middleware/validateDrug");

// ----------------- Render routes -----------------
route.get("/", services.home);
route.get("/manage", services.manage);
route.get("/dosage", services.dosage);
route.get("/purchase", services.purchase);
route.get("/add-drug", services.addDrug);
route.get("/update-drug", services.updateDrug);

// ----------------- API CRUD routes -----------------

// Tạo mới thuốc (validate trước khi tạo)
route.post("/api/drugs", validateDrug, controller.create);

// Lấy danh sách tất cả thuốc hoặc 1 thuốc theo id
route.get("/api/drugs", controller.find);

// Cập nhật thuốc theo id (validate trước khi cập nhật)
route.put("/api/drugs/:id", validateDrug, controller.update);

// Xóa thuốc theo id
route.delete("/api/drugs/:id", controller.delete);

// ----------------- API Purchase -----------------
// Tính toán số lượng thuốc cần mua dựa trên số ngày
route.post("/api/purchase", controller.purchase);

module.exports = route; // Xuất để server.js sử dụng
