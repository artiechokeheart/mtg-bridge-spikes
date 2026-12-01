const fs = require("fs").promises;

const readCSVTest = async () => {
  try {
    const data = (await fs.readFile("test.csv", "utf8")).split(/\r?\n/);
    const array = [];

    const keys = data[0].split(",");

    for (let i = 1; i < data.length; i++) {
      const object = {};
      const elements = [];
      const currentValue = data[i];
      let insideQuotes = false;
      //need to make a state machine
      for (let k = 0; k < currentValue.length; k++) {
        if (currentValue[k] === `"`) {
          insideQuotes = true;
        }

        if (insideQuotes) {
        }
      }

      for (let j = 0; j < keys.length; j++) {
        object[keys[j]] = elements[j];
      }
      array.push(object);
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
