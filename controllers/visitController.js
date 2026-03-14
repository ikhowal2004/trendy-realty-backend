const XLSX = require("xlsx");
const fs = require("fs");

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
    Date: new Date().toLocaleString()
  });

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

  XLSX.writeFile(workbook, filePath);

  res.json({ message: "Visit saved to Excel" });

};