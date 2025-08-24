const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const DATA_FILE = "data.json";

// Get all assignments
app.get("/assignments", (req, res) => {
  fs.readFile(DATA_FILE, "utf8", (err, data) => {
    if (err) return res.status(500).json({ error: "Error reading file" });
    res.json(JSON.parse(data || "[]"));
  });
});

// Add new assignment
app.post("/assignments", (req, res) => {
  const newAssignment = req.body;
  fs.readFile(DATA_FILE, "utf8", (err, data) => {
    if (err) return res.status(500).json({ error: "Error reading file" });

    let assignments = JSON.parse(data || "[]");
    assignments.push(newAssignment);

    fs.writeFile(DATA_FILE, JSON.stringify(assignments, null, 2), (err) => {
      if (err) return res.status(500).json({ error: "Error saving file" });
      res.json({ success: true, assignments });
    });
  });
});

// Delete assignment
app.delete("/assignments/:id", (req, res) => {
  const id = parseInt(req.params.id);

  fs.readFile(DATA_FILE, "utf8", (err, data) => {
    if (err) return res.status(500).json({ error: "Error reading file" });

    let assignments = JSON.parse(data || "[]");
    if (id >= 0 && id < assignments.length) {
      assignments.splice(id, 1);
    }

    fs.writeFile(DATA_FILE, JSON.stringify(assignments, null, 2), (err) => {
      if (err) return res.status(500).json({ error: "Error saving file" });
      res.json({ success: true, assignments });
    });
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
