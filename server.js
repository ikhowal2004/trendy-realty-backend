const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const propertyRoutes = require("./routes/PropertyRoutes");
const projectRoutes = require("./routes/projectRoutes");
const visitRoutes = require("./routes/visitRoutes");
dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());
app.use("/api/visit", visitRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/projects", projectRoutes);

app.get("/", (req, res) => {
  res.send("Trendy Realty API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
