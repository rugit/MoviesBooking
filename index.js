const express = require("express");
const mongoose = require("mongoose");

const userRouter = require("./routes/user.route");

mongoose
  .connect(
    "mongodb+srv://ruru:AsB8iC4sbqoCqKvM@cluster0.vkov36o.mongodb.net/Movie?retryWrites=true&w=majority&appName=Cluster0"
  )
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.log("MongoDB connection error");
    throw err;
  });

const app = express();
const PORT = 3000;

// Middleware for parsing JSON and URL-encoded bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  return res.status(200).json({ message: "success" });
});

app.use("/users", userRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
