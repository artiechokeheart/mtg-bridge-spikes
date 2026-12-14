// import { assert } from "node:assert";
import { parse } from "csv-parse/sync";
import { promises as fs } from "fs";

const data = `Name,Set code,Set name,Collector number,Foil,Rarity,Quantity,ManaBox ID,Scryfall ID,Purchase price,Misprint,Altered,Signed,Condition,Language,Proxy,Purchase price currency,Added
"Spot, Felis catus",TRC,Star Trek Commander,29,normal,rare,1,117988,ccdc8c1a-68ba-4498-a336-13676d8de107,1.88,false,false,false,near_mint,en,false,GBP,2026-12-01T18:30:55.829Z
Sol Ring,FRC,Reality Fracture Commander,21,normal,uncommon,1,116898,8ee443cc-e17a-493b-9c93-1f9e141a30e4,1.29,false,false,false,near_mint,en,false,GBP,2026-12-01T18:31:14.022Z
Command Tower,FRC,Reality Fracture Commander,22,normal,common,1,116853,1ac6cb62-45da-4e9a-84c6-09e6eacf0664,0.3,false,false,false,near_mint,en,false,GBP,2026-12-01T18:31:42.544Z
Winnower Patrol,MOR,Morningtide,139,normal,common,1,24886,a47bed84-5a4a-4f16-af6c-789c542ce3a7,0.07,false,false,false,poor,en,false,GBP,2026-12-01T18:32:03.396Z
Tide Drifter,BFZ,Battle for Zendikar,67,foil,uncommon,1,10284,4c590579-e0ef-4839-8f67-f52813cd9fe7,0.33,false,false,false,good,ja,false,GBP,2026-12-01T18:32:37.193Z
Body of Research,STX,Strixhaven: School of Mages,168,normal,mythic,1,58234,98b56823-0076-49cc-b5aa-4accb8e2782e,1.01,false,false,false,mint,en,false,GBP,2026-12-01T18:34:11.296Z`;

const hardCodedRecords = parse(data, { columns: true, skip_empty_lines: true });
console.log(hardCodedRecords.length);

const parseDataFromCSVFile = async () => {
  try {
    const data = await fs.readFile("test.csv", "utf8");

    const records = parse(data, { columns: true, skip_empty_lines: true });

    await fs.writeFile("data.json", JSON.stringify(records, null, 2), "utf8");
    console.log("json successful", records.length);
  } catch (error) {
    console.error("Error reading file:", error);
  }
};

parseDataFromCSVFile();
