const XLSX = require("xlsx");
const fs = require("fs");
const VisitorCounter = require("../models/VisitorCounter");

const filePath = "visits.xlsx";

exports.scheduleVisit = (req, res) => {
  const { name, phone, email, budget } = req.body;

  let data = [];

  if (fs.existsSync(filePath)) {
    const workbook = XLSX.readFile(filePath);
    const sheet = workbook.Sheets["Sheet1"];
    data = XLSX.utils.sheet_to_json(sheet);
  }

  data.push({
    Name: name,
    Phone: phone,
    Email: email,
    Budget: budget,
    Date: new Date().toLocaleString(),
  });

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
  XLSX.writeFile(workbook, filePath);

  res.json({ message: "Visit saved to Excel" });
};

exports.incrementVisitorCounter = async (req, res) => {
  try {
    const counter = await VisitorCounter.findOneAndUpdate(
      { key: "website" },
      {
        $inc: { count: 1 },
        $setOnInsert: { key: "website" },
      },
      {
        new: true,
        upsert: true,
      },
    );

    return res.status(200).json({
      success: true,
      visitorNumber: counter.count,
      message: `You are visitor no. ${counter.count}`,
    });
  } catch (error) {
    console.error("Visitor counter increment failed:", error);
    return res.status(500).json({
      success: false,
      message: "Could not update visitor counter",
    });
  }
};

exports.getVisitorCounter = async (req, res) => {
  try {
    const counter = await VisitorCounter.findOne({ key: "website" }).lean();

    return res.status(200).json({
      success: true,
      visitorNumber: counter?.count || 0,
    });
  } catch (error) {
    console.error("Visitor counter fetch failed:", error);
    return res.status(500).json({
      success: false,
      message: "Could not fetch visitor counter",
    });
  }
};
