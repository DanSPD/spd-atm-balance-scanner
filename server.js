
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "10kb" }));

app.use(express.static(
  path.join(__dirname, "public")
));

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    application: "SPD ATM Balance Scanner",
    status: "ONLINE",
    mode: "DEMO"
  });
});

app.post("/api/verify-demo", (req, res) => {
  if (!req.body || req.body.consent !== true) {
    return res.status(403).json({
      success: false,
      message: "Authorization required."
    });
  }

  res.json({
    success: true,
    status: "UNABLE_TO_VERIFY",
    message: "Live banking verification is not connected.",
    mode: "DEMO"
  });
});

app.listen(PORT, () => {
  console.log(`SPD server running on port ${PORT}`);
});
