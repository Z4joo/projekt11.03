const express = require("express");
const cors = require("cors");
const { connectDB } = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API działa");
});

const start = async () => {
  await connectDB();
  app.listen(5000, () => {
    console.log(" Serwer działa na porcie 5000");
  });
};

start();