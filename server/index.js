import dotenv from "dotenv";
dotenv.comfig();
import e from "express";

const app = e();

app.get("/", (req, res) => {
  res.send("API is running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});
