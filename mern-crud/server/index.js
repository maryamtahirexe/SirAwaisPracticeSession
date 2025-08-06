import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import userRoutes from "./routes/user/user.js";
import postRoutes from "./routes/post/post.js";
import commentRoutes from "./routes/comment/comment.js";

dotenv.config();
//not final one
const app = express();

app.use(express.json({ limit: "30mb", extented: true }));
app.use(express.urlencoded({ extended: true }));

app.use(cors());
app.use("/user", userRoutes);
app.use("/post", postRoutes);
app.use("/comment", commentRoutes);

const PORT = process.env.PORT || 8081;

mongoose
  .set("strictQuery", true)
  .connect(process.env.CONNECTION_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() =>
    app.listen(PORT, () =>
      console.log(`Server is up and running on port ${PORT}`)
    )
  )
  .catch((error) => console.log(error.message));
