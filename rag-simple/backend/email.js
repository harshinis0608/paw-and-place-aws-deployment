import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'Gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendContactEmail({
  name,
  email,
  dogName,
  service,
  message,
}) {
  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: 'harshinis0608@gmail.com',
    replyTo: email,
    subject: `New Contact Form Submission - ${name}`,
    text: `
New contact form submission

Name: ${name}
Email: ${email}
Dog's Name: ${dogName || 'Not provided'}
Service: ${service}

Message:
${message}
    `,
  });
}