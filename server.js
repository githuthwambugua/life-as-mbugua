const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/lifeGallery")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const imageSchema = new mongoose.Schema({
    imageUrl: String,
    createdAt: { type: Date, default: Date.now }
});

const Image = mongoose.model("Image", imageSchema);

// Multer setup
const storage = multer.diskStorage({
    destination: "./uploads",
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

// Upload route
app.post("/upload", upload.single("image"), async (req, res) => {
    const newImage = new Image({
        imageUrl: `/uploads/${req.file.filename}`
    });

    await newImage.save();
    res.json(newImage);
});

// Fetch images
app.get("/images", async (req, res) => {
    const images = await Image.find().sort({ createdAt: -1 });
    res.json(images);
});

app.listen(5000, () => console.log("Server running on port 5000"));