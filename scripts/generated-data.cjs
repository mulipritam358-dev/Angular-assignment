
const fs = require("node:fs");
const path = require("node:path");

const filePath = path.join(
  __dirname,
  "../public/data/organisations.json"
);

// Step 1: Read existing JSON data
const existingData = JSON.parse(
  fs.readFileSync(filePath, "utf8")
);

// Step 2: Preserve the original eight records
const originalData = existingData.slice(0, 8);

const organisations = [...originalData];

// Step 3: Generate additional records
for (let i = 0; organisations.length < 137; i++) {

  const original =
    originalData[i % originalData.length];

  const newOrganisation = {
    ...original,

    id: 1000 + i,

    name:
      typeof original.name === "string" &&
      original.name.trim() !== ""
        ? `${original.name} - Branch ${i + 1}`
        : original.name
  };

  organisations.push(newOrganisation);
}

// Step 4: Write data into the JSON file
fs.writeFileSync(
  filePath,
  JSON.stringify(organisations, null, 2),
  "utf8"
);

console.log("Data generated successfully!");
console.log("Total records:", organisations.length);
