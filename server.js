const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/portfolio")
.then(() => {
    console.log("✅ MongoDB Connected Successfully");
})
.catch((err) => {
    console.error("❌ MongoDB Connection Error:", err);
});

// Contact Schema
const ContactSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    subject: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Model
const Contact = mongoose.model("Contact", ContactSchema);

// Test Route
app.get("/", (req, res) => {
    res.send("Server Running...");
});

// Contact Route
app.post("/contact", async (req, res) => {
    try {
        const contact = new Contact(req.body);
        await contact.save();

        res.status(201).json({
            success: true,
            message: "Data Saved Successfully"
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            success: false,
            message: "Error Saving Data"
        });
    }
});

// Start Server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});