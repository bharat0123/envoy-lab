import express from "express";

const app = express();
const PORT = 3001;

app.get("/", (_req, res) => {
  res.send("hello service a");
});

app.listen(PORT, () => {
  console.log(`Service A listening on port ${PORT}`);
});
