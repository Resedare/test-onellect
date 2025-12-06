"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const fs_1 = __importDefault(require("fs"));
const axios_1 = __importDefault(require("axios"));
const path_1 = __importDefault(require("path"));
const randomizer_1 = require("./utils/randomizer");
const sorting_1 = require("./utils/sorting");
const sorting_2 = require("./utils/sorting");
const algorithms = { bubbleSort: sorting_1.bubbleSort, quickSort: sorting_2.quickSort };
async function main() {
    // Сначала генерируем и выводим - работает всегда
    const arr = (0, randomizer_1.randomArray)();
    console.log("=== Randomizer Test ===");
    console.log("Generated array:", arr);
    console.log("");
    const keys = Object.keys(algorithms);
    const chosen = keys[Math.floor(Math.random() * keys.length)];
    const sorted = algorithms[chosen](arr);
    console.log("Sorted:", sorted);
    console.log("");
    const configPath = path_1.default.join(__dirname, "..", "config.json");
    console.log("Trying to load config from:", configPath);
    console.log("File exists:", fs_1.default.existsSync(configPath));
    try {
        const configContent = fs_1.default.readFileSync(configPath, "utf-8");
        console.log("File content length:", configContent.length);
        console.log("File content (first 100 chars):", JSON.stringify(configContent.substring(0, 100)));
        const trimmed = configContent.trim();
        console.log("Trimmed length:", trimmed.length);
        if (!trimmed) {
            console.log("⚠ Config file appears empty after trimming - skipping API request");
            return;
        }
        const config = JSON.parse(trimmed);
        if (!config.apiUrl) {
            console.log("⚠ apiUrl is missing in config.json - skipping API request");
            return;
        }
        console.log("Config loaded successfully, apiUrl:", config.apiUrl);
        try {
            await axios_1.default.post(config.apiUrl, {
                algorithm: chosen,
                source: arr,
                sorted,
            });
            console.log("✓ Data sent successfully");
        }
        catch (err) {
            console.log("⚠ Error sending data:", err.message);
        }
    }
    catch (err) {
        console.log("⚠ Error reading/parsing config.json:", err.message);
        console.log("Skipping API request, but randomizer works fine!");
    }
}
main();
