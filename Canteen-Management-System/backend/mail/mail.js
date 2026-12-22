require('dotenv').config();

const nodemailer = require('nodemailer');

function sendEmail(to, otp) {
  const sender = process.env.EMAILUSER;
  const password = process.env.EMAILPASSWORD;

  if (!sender || !password) {
    console.error('Email configuration is missing. Set EMAILUSER and EMAILPASSWORD.');
    return;
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: sender, pass: password }
  });

  const text = `Your OTP is ${otp}\nOTP valid till 2min`;
  const mailOptions = {
    from: sender,
    to,
    subject: 'Reset Password - FoodZone',
    text,
    html: require('./otpEmailView')({ otp })
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('Unable to send OTP email:', error);
    } else {
      console.log('Email sent:', info.response);
    }
  });
}

module.exports = sendEmail;
