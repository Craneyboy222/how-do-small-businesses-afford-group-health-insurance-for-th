import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: 'smtp.example.com',
  port: 587,
  secure: false,
  auth: {
    user: 'username@example.com',
    pass: 'userpassword'
  }
});

export const sendEmail = async (to, subject, text) => {
  const mailOptions = {
    from: 'no-reply@example.com',
    to,
    subject,
    text
  };

  return transporter.sendMail(mailOptions);
};