import express from "express";

const app = express();
const PORT = 3002;

app.get("/", (_req, res) => {
  res.send("hello service b");
});

app.listen(PORT, () => {
  console.log(`Service B listening on port ${PORT}`);
});
