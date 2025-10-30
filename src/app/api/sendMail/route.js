import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const { email, role, phone, message } = await req.json();

    // Transporter configuration (use your Gmail)
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER, // e.g. wedworks.official@gmail.com
        pass: process.env.GMAIL_APP_PASSWORD, // App Password (not regular password)
      },
    });

    const mailOptions = {
      from: email,
      to: "wedworks.official@gmail.com",
      subject: `New Contact Form Submission from ${email}`,
      html: `
        <h2>New Contact Request</h2>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Role:</strong> ${role}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Message:</strong> ${message || "No additional info provided."}</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    return Response.json({ success: true, message: "Email sent successfully" });
  } catch (error) {
    console.error("Email send error:", error);
    return Response.json(
      { success: false, message: "Failed to send email" },
      { status: 500 }
    );
  }
}
