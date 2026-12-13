// server.js
const express = require("express");
const app = express();
const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Hello, Patrick Dabrowski!");
});

const gpus = [
  { id: 1,  name: "GeForce RTX 5070",           hersteller: "NVIDIA" },    
  { id: 2,  name: "GeForce RTX 3060",           hersteller: "NVIDIA" },
  { id: 3,  name: "GeForce RTX 4060 Laptop",    hersteller: "NVIDIA" },
  { id: 4,  name: "GeForce RTX 4060",           hersteller: "NVIDIA" },
  { id: 5,  name: "GeForce RTX 3050",           hersteller: "NVIDIA" },
  { id: 6,  name: "GeForce RTX 5060",           hersteller: "NVIDIA" },
  { id: 7,  name: "GeForce RTX 5060 Ti",        hersteller: "NVIDIA" },
  { id: 8,  name: "GeForce RTX 5060 Laptop",    hersteller: "NVIDIA" },
  { id: 9,  name: "GeForce GTX 1650",           hersteller: "NVIDIA" },
  { id: 10, name: "GeForce RTX 4060 Ti",        hersteller: "NVIDIA" }
];

app.get("/gpus", (req, res) => {
  res.json(gpus);
});

app.get("/gpus/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const gpu = gpus.find(g => g.id === id);

  if (!gpu) {
    return res.status(404).json({ error: "GPU not found" });
  }

  res.json(gpu);
});

// Start the server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});