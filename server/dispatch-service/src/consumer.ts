import amqp from "amqplib";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config({ override: true });

export const startSendOtpConsumer = async () => {
  try {
    const connection = await amqp.connect(
      process.env.RABBITMQ_URL || {
        protocol: "amqp",
        hostname: process.env.Rabbitmq_Host || "localhost",
        port: parseInt(process.env.Rabbitmq_Port || "5672"),
        username: process.env.Rabbitmq_Username,
        password: process.env.Rabbitmq_Password,
      }
    );

    const channel = await connection.createChannel();

    const queueName = "send-otp";

    await channel.assertQueue(queueName, { durable: true });

    console.log("Mail Service consumer started, listening for otp emails");

    channel.consume(queueName, async (msg) => {
      if (msg) {
        try {
          const { to, subject, body } = JSON.parse(msg.content.toString());

          // 1. Cloud Production : Brevo HTTPS REST API
          if (process.env.BREVO_API_KEY) {
            const senderEmail = process.env.USER || process.env.GMAIL_USER || "arnavprajapati3101@gmail.com";
            const response = await fetch("https://api.brevo.com/v3/smtp/email", {
              method: "POST",
              headers: {
                "accept": "application/json",
                "api-key": process.env.BREVO_API_KEY,
                "content-type": "application/json",
              },
              body: JSON.stringify({
                sender: { name: "SYNEXSPHERE", email: senderEmail },
                to: [{ email: to }],
                subject,
                textContent: body,
              }),
            });

            if (response.ok) {
              console.log(`OTP mail sent successfully to ${to}`);
            } else {
              const errData = await response.text();
              console.error("Brevo API error:", errData);
            }
          }
          // 2. Local Development: Nodemailer Gmail SMTP
          else {
            const transporter = nodemailer.createTransport({
              host: "smtp.gmail.com",
              port: 465,
              secure: true,
              auth: {
                user: process.env.USER,
                pass: process.env.PASSWORD,
              },
            });

            await transporter.sendMail({
              from: "SYNEXSPHERE",
              to,
              subject,
              text: body,
            });

            console.log(`OTP mail sent to ${to}`);
          }

          channel.ack(msg);
        } catch (error) {
          console.error("Failed to send otp", error);
        }
      }
    });
  } catch (error) {
    console.log("Failed to start rabbitmq consumer", error);
  }
};