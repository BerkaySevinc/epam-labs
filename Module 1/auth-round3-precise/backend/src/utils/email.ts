import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;
const smtpHost = process.env.SMTP_HOST;
const smtpPort = Number(process.env.SMTP_PORT || 587);

async function createTransporter() {
  if (smtpHost && smtpUser && smtpPass) {
    return nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });
  }

  const testAccount = await nodemailer.createTestAccount();
  return nodemailer.createTransport({
    host: testAccount.smtp.host,
    port: testAccount.smtp.port,
    secure: testAccount.smtp.secure,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });
}

export async function sendPasswordResetEmail(email: string, resetUrl: string) {
  const transporter = await createTransporter();
  const message = {
    from: process.env.EMAIL_FROM || 'no-reply@example.com',
    to: email,
    subject: 'Reset your password',
    html: `<p>Click the link below to reset your password. The link expires in 30 minutes.</p>
           <p><a href="${resetUrl}">${resetUrl}</a></p>`,
  };

  const info = await transporter.sendMail(message);

  if (nodemailer.getTestMessageUrl(info)) {
    console.info('Password reset preview URL:', nodemailer.getTestMessageUrl(info));
  }
}
