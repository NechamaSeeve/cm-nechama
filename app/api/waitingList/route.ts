import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

type RequestBody = {
  email: string;
};

export async function POST(request: Request) {
  try {
    const { email, newsletter } = (await request.json()) as RequestBody & { newsletter?: boolean };

    if (!email) {
      return NextResponse.json({ message: "Email is required" }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM_EMAIL,
      to: email,
      subject: "Thank you for Joining!",
      text: `Thank you for joining our waiting list with the email: ${email}`
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM_EMAIL,
      to: process.env.SMTP_TO_EMAIL,
      subject: "A new signup to the waiting list",
      text: `${newsletter ? "Signed up for the newsletter.\n" : ""} New signup with email: ${email}`
    });

    return NextResponse.json({ message: "Successfully signed up!" }, { status: 200 });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json({ message: "Failed to send email" }, { status: 500 });
  }
}
