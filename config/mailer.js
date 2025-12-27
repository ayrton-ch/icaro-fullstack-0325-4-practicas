require("dotenv").config();

module.exports = {
  host: "emailengine.example.com",
  port: 2525,
  secure: false,
  auth: {
    user: process.env.MAIL_USER,
    pass: process.env.MAIL_PASS,
  },
};
