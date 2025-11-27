import express from "express";

const app = express();
app.use(express.json());

// Manifest required by MCP
app.get("/.well-known/manifest.json", (req, res) => {
  res.json({
    "name": "safar-mcp",
    "version": "1.0.0",
    "tools": [
      {
        "name": "searchFlights",
        "description": "Search real flights using SAFAR Engine backend API",
        "input_schema": {
          "type": "object",
          "properties": {
            "origin": { "type": "string" },
            "destination": { "type": "string" },
            "date": { "type": "string" }
          },
          "required": ["origin", "destination", "date"]
        }
      }
    ]
  });
});

// Tool Implementation
app.post("/tool/searchFlights", async (req, res) => {
  const { origin, destination, date } = req.body;

  // Call your SAFAR backend (or Amadeus / Skyscanner)
  const result = {
    status: "success",
    request: { origin, destination, date },
    sample: "Here would be the real flight data…"
  };

  res.json(result);
});

app.listen(3002, () => {
  console.log("SAFAR MCP Server running on port 3002");
});
