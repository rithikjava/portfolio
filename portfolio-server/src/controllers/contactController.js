const Contact = require("../models/Contact");
const nodemailer = require("nodemailer");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_RECEIVER_EMAIL = "rithikm084@gmail.com";

const getMailerTransport = () => {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;

  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
};

const sendContactEmail = async (payload) => {
  const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || DEFAULT_RECEIVER_EMAIL;
  const transporter = getMailerTransport();

  if (!transporter) {
    console.warn("SMTP is not configured. Contact email was not sent.");
    return;
  }

  await transporter.sendMail({
    from: `"Portfolio Contact Form" <${process.env.SMTP_USER}>`,
    to: receiverEmail,
    replyTo: payload.email,
    subject: `New portfolio message from ${payload.name}`,
    text: `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`,
    html: `<p><strong>Name:</strong> ${payload.name}</p><p><strong>Email:</strong> ${payload.email}</p><p><strong>Message:</strong></p><p>${payload.message}</p>`,
  });
};

exports.submitContactForm = async (req, res, next) => {
  try {
    const payload = {
      name: String(req.body.name || "").trim(),
      email: String(req.body.email || "")
        .trim()
        .toLowerCase(),
      message: String(req.body.message || "").trim(),
    };

    if (!payload.name || payload.name.length < 2) {
      return res.status(400).json({ message: "Name must be at least 2 characters." });
    }

    if (!emailRegex.test(payload.email)) {
      return res.status(400).json({ message: "Please provide a valid email address." });
    }

    if (!payload.message || payload.message.length < 10) {
      return res
        .status(400)
        .json({ message: "Message should be at least 10 characters long." });
    }

    await Contact.create(payload);
    await sendContactEmail(payload);
    res.status(201).json({ message: "Message sent successfully!" });
  } catch (error) {
    next(error);
  }
};
