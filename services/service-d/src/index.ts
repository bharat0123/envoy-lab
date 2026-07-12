import express from "express";

const app = express();
const PORT = 3004;

app.get("/", (_req, res) => {
  res.send("hello service d");
});

app.listen(PORT, () => {
  console.log(`Service D listening on port ${PORT}`);
});
