const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();
const PORT = 5000;

// middlewares
app.use(cors());
app.use(express.json());

// ✅ EMAIL TRANSPORTER (CREATE ONLY ONCE)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "vkachanta9346@gmail.com",
    pass: "YOUR_GMAIL_APP_PASSWORD", // ❗ NOT normal password
  },
});

// ✅ TEST ROUTE
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

// ✅ REGISTER
app.post("/api/register", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields required" });
  }

  res.json({ message: "Register successful" });
});

// ✅ LOGIN
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  res.json({ message: "Login successful" });
});

// ✅ FORGOT PASSWORD
app.post("/api/forgot-password", async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  try {
    const mailOptions = {
      from: "vkachanta9346@gmail.com",
      to: email,
      subject: "Password Reset Link",
      text: `Click here to reset your password:
http://localhost:3000/forgot-password`,
    };

    await transporter.sendMail(mailOptions);

    res.json({ message: "Reset link sent to your email" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error sending email" });
  }
});

// start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
