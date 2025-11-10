const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const { ethers } = require("ethers");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Endpoint tạo nonce
app.get("/nonce", (req, res) => {
  const nonce = Math.floor(Math.random() * 1000000).toString();
  res.json({ nonce });
});

// Endpoint xác thực chữ ký
app.post("/verify", (req, res) => {
  const { address, signature, nonce } = req.body;
  const message = `Sign this message to log in: ${nonce}`;

  try {
    const signerAddress = ethers.verifyMessage(message, signature);
    console.log("Request verify:", { address, signerAddress });

    if (signerAddress.toLowerCase() === address.toLowerCase()) {
      res.json({
        success: true,
        address,
        message: "Signature verified — user authenticated!",
      });
    } else {
      res.json({ success: false, message: "Invalid signature!" });
    }
  } catch (error) {
    console.error("Server error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

app.listen(3000, () => console.log("Server running at http://localhost:3000"));
