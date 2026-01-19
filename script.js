// ===== CONFIGURATION =====
const sheetId = "10hW8dExgLVeGune1zAEU7Z6pkNM3vGoF7Sq8QTz70cA";
const sheetName = "Form Responses 1";
const apiKey = "AIzaSyBF0a01A318_LefSqo7hHdDBGWiP0G1n8E";

// ===== BUILD API URL (FIXED) =====
const url = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${sheetName}?key=${apiKey}`;

// ===== FETCH DATA FROM GOOGLE SHEETS =====
fetch(url)
  .then(response => response.json())
  .then(data => {
    const rows = data.values;

    // Remove header row
    const tableData = rows.slice(1);

    const tableBody = document.querySelector("#hospitalTable tbody");
    tableBody.innerHTML = "";

    tableData.forEach(row => {
      const tr = document.createElement("tr");

      // Column indexes (based on your sheet)
      const hospitalName = row[1];
      const totalBeds = row[2];
      const occupiedBeds = row[3];
      const icuBeds = row[4];
      const discharges = row[5];
      const critical = row[6];

      const values = [
        hospitalName,
        totalBeds,
        occupiedBeds,
        icuBeds,
        discharges,
        critical
      ];

      values.forEach(value => {
        const td = document.createElement("td");
        td.textContent = value || "-";
        tr.appendChild(td);
      });

      tableBody.appendChild(tr);
    });
  })
  .catch(error => {
    console.error("Error fetching data:", error);
  });

// ===== AUTO REFRESH EVERY 1 MINUTE =====
setInterval(() => {
  location.reload();
}, 60000);
