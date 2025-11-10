import express from "express";
import fs from "node:fs";
import path from "path";

let app = express();

app.get("/api/user", (req, res) => {
  try {
    let filepath = path.resolve("./model/api.json");
    let data = fs.readFileSync(filepath, "utf-8");
    data = JSON.parse(data);

    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ error: "data not read" });
  }
});

app.listen(8000, () => {
  console.log("server is on");
});
