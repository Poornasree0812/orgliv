const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./src/config/db");

// ROUTES
const authRoutes = require("./src/routes/authRoutes");
const productRoutes = require("./src/routes/productRoutes");
const adminRoutes = require("./src/routes/adminRoutes");
const orderRoutes = require("./src/routes/orderRoutes");
const farmerRoutes = require("./src/routes/farmerRoutes");
const adminOrderRoutes = require("./src/routes/adminOrderRoutes");
const paymentRoutes = require("./src/routes/paymentRoutes");
const farmerAdminRoutes = require("./src/routes/farmerAdminRoutes");
const containerRoutes = require("./src/routes/containerRoutes");
const packingRoutes = require("./src/routes/packingRoutes");

const app = express();

// -------------------- DATABASE CONNECT --------------------
connectDB(); // ✅ THIS WAS MISSING (MOST IMPORTANT LINE)

// -------------------- MIDDLEWARE --------------------
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://frolicking-manatee-8887d2.netlify.app",
      "https://orgliv.netlify.app",
    ],
    credentials: true,
  })
);

app.options("*", cors());
app.use(express.json());

// -------------------- TEST ROUTE --------------------
app.get("/", (req, res) => {
  res.send("OrgLiv backend is live...");
});

app.get("/health", (req, res) => {
  res.status(200).send({ status: "OK", service: "OrgLiv Backend"});
});

// -------------------- ROUTES --------------------
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/farmer", farmerRoutes);
app.use("/api/admin/orders", adminOrderRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/farmer-admin", farmerAdminRoutes);
app.use("/api/container", containerRoutes);
app.use("/api/packing", packingRoutes);

// -------------------- SERVER START --------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log("Server running")
);

const path = require("path");

// Serve frontend build
app.use(express.static(path.join(__dirname, "../frontend/build")));

app.get("*", (req, res) => {
  res.sendFile(
    path.join(__dirname, "../frontend/build", "index.html")
  );
});
