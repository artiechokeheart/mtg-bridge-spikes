const fs = require("fs").promises;

const readCSVTest = async () => {
  try {
    const data = (await fs.readFile("test.csv", "utf8")).split(/\r?\n/);
    const objects = [];
    const keys = data[0].split(",");

    for (let i = 1; i < data.length; i++) {
      const rowObject = {};
      const value = [];
      const currentRowString = data[i];
      console.log(currentRowString);
      let insideQuotes = false;
      let lastQuotemarkIndex;
      let insideComma = true;
      let lastCommaIndex = undefined;

      for (let k = 0; k < currentRowString.length; k++) {
        if (currentRowString[k] === "," && !insideQuotes) {
          if (lastCommaIndex) {
            value.push(currentRowString.slice(lastCommaIndex + 1, k));
          } else {
            value.push(currentRowString.slice(0, k));
          }
          lastCommaIndex = k;
        }
        if (currentRowString[k] === `"` && !insideQuotes) {
          lastQuotemarkIndex = k;
          insideQuotes = true;
        } else if (currentRowString[k] === `"` && insideQuotes) {
          insideQuotes = false;
        }
      }
      console.log(value);
      for (let j = 0; j < keys.length; j++) {
        row[keys[j]] = elements[j];
      }
      objects.push(row);
    }
  } catch (error) {
    console.error("Error reading file:", error);
  }
};

readCSVTest();

const CSVStateMachine = () => {};

const writeToJSON = async () => {
  try {
    const data = await fs.readFile("test.csv", "utf8");

    await fs.writeFile("data.json", JSON.stringify(data, null, 2), "utf8");
    console.log("json successful");
  } catch (error) {
    console.error("Error reading file:", error);
  }
};
