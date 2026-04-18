const express = require("express");
const cors = require("cors");
const multer = require("multer");
const crypto = require("crypto");

const app = express();
app.use(cors());
app.use(express.json());

// File upload setup
const storage = multer.memoryStorage();
const upload = multer({ storage });

// Generate RSA keys
const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", {
  modulusLength: 2048,
});

// 🔐 SIGN API
app.post("/sign", upload.single("file"), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const fileData = req.file.buffer;

    const sign = crypto.createSign("SHA256");
    sign.update(fileData);
    sign.end();

    const signature = sign.sign(privateKey, "hex");

    res.json({
      message: "Document signed successfully",
      signature: signature,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Signing failed" });
  }
});

// ✅ VERIFY API
app.post("/verify", upload.single("file"), (req, res) => {
  try {
    if (!req.file || !req.body.signature) {
      return res.status(400).json({ error: "Missing file or signature" });
    }

    const fileData = req.file.buffer;
    const signature = req.body.signature;

    const verify = crypto.createVerify("SHA256");
    verify.update(fileData);
    verify.end();

    const isValid = verify.verify(publicKey, signature, "hex");

    res.json({
      valid: isValid,
      message: isValid ? "Valid Signature ✅" : "Invalid Signature ❌",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Verification failed" });
  }
});

// Root route (optional for testing)
app.get("/", (req, res) => {
  res.send("Digital Signature Backend Running 🚀");
});

// Start server
app.listen(5000, () => {
  console.log("✅ Server running at http://localhost:5000");
});