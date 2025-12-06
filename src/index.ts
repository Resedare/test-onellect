import fs from "fs";
import axios from "axios";
import path from "path";

import { randomArray } from "./utils/randomizer";
import { bubbleSort } from "./utils/sorting";
import { quickSort } from "./utils/sorting";

const algorithms = { bubbleSort, quickSort };

async function main() {
  const arr = randomArray();
  console.log("Generated array:", arr);
  console.log("");

  const keys = Object.keys(algorithms) as Array<keyof typeof algorithms>;
  const chosen = keys[Math.floor(Math.random() * keys.length)];

  const sorted = algorithms[chosen](arr);
  console.log("Sorted:", sorted);
  console.log("");

  console.log(`Used algorithm: ${chosen}`);

  const configPath = path.join(__dirname, "..", "config.json");
  
  
  try {
    const configContent = fs.readFileSync(configPath, "utf-8");
    
    const trimmed = configContent.trim();
    
    if (!trimmed) {
      return;
    }
    
    const config = JSON.parse(trimmed);
    
    if (!config.apiUrl) {
      return;
    }

    
    try {
      await axios.post(config.apiUrl, {
        sorted
      });
    } catch (err: any) {
      console.log("Error", err.message);
    }
  } catch (err: any) {
    console.log("Error", err.message);
  }
}

main();
