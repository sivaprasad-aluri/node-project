import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath = path.join(__dirname, "resources/large.txt");
const outputPath = path.join(__dirname, "resources/largeOutput.txt");

const readStream = fs.createReadStream(filePath, {
  encoding: "utf-8",
  highWaterMark: 1024,
});

const writeStream = fs.createWriteStream(outputPath);

console.log("Starting to read file...");

readStream.on("data", (chunk: string) => {
  console.log("Read chunk:", chunk.length, "chars");

  const chunkToWrite = chunk.toUpperCase();

  // Respect backpressure
  const ok = writeStream.write(chunkToWrite);
  if (!ok) readStream.pause();
});

readStream.on("end", () => {
  console.log("Finished reading file.");
  writeStream.end(() => {
    console.log("Finished writing file.");
  });
});

writeStream.on("error", (err) => {
  console.error("Error writing to file:", err);
});
