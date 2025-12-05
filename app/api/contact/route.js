import nodemailer from "nodemailer";
import mongoose from "mongoose";

const MONGO_URI = process.env.MONGO_URI;
const EMAIL_USER = process.env.EMAIL_USER;
const EMAIL_PASS = process.env.EMAIL_PASS;

const ContactSchema = new mongoose.Schema({
  name: String,
  email: String,
  subject: String,
  message: String,
});

const ContactMessage =
  mongoose.models.ContactMessage ||
  mongoose.model("ContactMessage", ContactSchema);

async function connectDB() {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(MONGO_URI);
  }
}

export async function POST(req) {
  try {
    const { name, email, subject, message } = await req.json();

    await connectDB();

    await ContactMessage.create({ name, email, subject, message });

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: EMAIL_USER, pass: EMAIL_PASS },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${EMAIL_USER}>`,
      to: EMAIL_USER,
      subject: `New Message: ${subject}`,
      text: `
      Name: ${name}
      Email: ${email}
      Message: ${message}
      `,
    });

    return Response.json(
      { success: true, message: "Message sent successfully" },
      { status: 200 }
    );
  } catch (err) {
    console.error("Contact API Error:", err);
    return Response.json({ success: false, error: err.message }, { status: 500 });
  }
}
