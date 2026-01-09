const express = require("express");
const nodemailer = require("nodemailer");
const router = express.Router();

// Dummy in-memory storage for reset tokens
const resetTokens = {};

// POST /forgot-password
router.post("/forgot-password", async (req, res) => {
  const { email } = req.body;

  const resetToken = Math.random().toString(36).substring(2, 15);
  resetTokens[email] = resetToken;

  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "vkachanta9346@gmail.com",
      pass: "vijaya@6606",
    },
  });

  let mailOptions = {
    from: "your-email@gmail.com",
    to: email,
    subject: "Password Reset Link",
    text: `Click here to reset your password: http://localhost:3000/reset-password/${resetToken}`,
  };

  try {
    await transporter.sendMail(mailOptions);
    res.status(200).json({ message: "Reset link sent to your email!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error sending email" });
  }
});

module.exports = router;
