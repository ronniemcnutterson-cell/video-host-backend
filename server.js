const express = require("express");
const multer = require("multer");
const cors = require("cors");
const cloudinary = require("cloudinary").v2;

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

// Cloudinary config (replace with your keys)
cloudinary.config({
    cloud_name: "root",
    api_key: "159776394541261",
    api_secret: "fN3u669kyhi3ghd4TrBkr37TVEg"
});

// Upload route (WITH LOGIN CHECK)
app.post("/upload", upload.single("video"), async (req, res) => {
    const { username, password } = req.body;

    if (username !== "Skumz" || password !== "Imfuckininvincible!") {
        return res.status(403).json({ error: "Unauthorized" });
    }

    try {
        const result = await cloudinary.uploader.upload(req.file.path, {
            resource_type: "video"
        });

        res.json({ url: result.secure_url });
    } catch (err) {
        res.status(500).json({ error: "Upload failed" });
    }
});

// Store video URLs in memory (replace with DB if you care about persistence)
let videos = [];

app.post("/save-video", (req, res) => {
    videos.push(req.body.url);
    res.json({ success: true });
});

app.get("/videos", (req, res) => {
    res.json(videos);
});

app.listen(3000, () => console.log("Server running on port 3000"));