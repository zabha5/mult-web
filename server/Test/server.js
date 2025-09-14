// server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import multer from "multer";

const app = express();
app.use(cors());
app.use(express.json());

// Multer for handling image uploads
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/simpleDB", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// Schema
const ItemSchema = new mongoose.Schema({
  title: String,
  description: String,
  image: Buffer, // storing raw image in DB (simpler way)
  imageType: String,
});
const Item = mongoose.model("Item", ItemSchema);

// API to insert data
app.post("/api/items", upload.single("image"), async (req, res) => {
  try {
    const newItem = new Item({
      title: req.body.title,
      description: req.body.description,
      image: req.file.buffer,
      imageType: req.file.mimetype,
    });
    await newItem.save();
    res.json({ message: "Item saved!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// API to fetch items
app.get("/api/items", async (req, res) => {
  const items = await Item.find();
  res.json(
    items.map((item) => ({
      id: item._id,
      title: item.title,
      description: item.description,
      image: `data:${item.imageType};base64,${item.image.toString("base64")}`,
    }))
  );
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
