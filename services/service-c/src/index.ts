import express from "express";

const app = express();
const PORT = 3003;

app.get("/", (_req, res) => {
  res.send("hello service c");
});

app.listen(PORT, () => {
  console.log(`Service C listening on port ${PORT}`);
});
