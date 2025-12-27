const nodemailer = require("nodemailer");
const config = require("./config/mailer");

// Create a test account and log the credentials
// const testAccount = nodemailer.createTestAccount();
// testAccount.then((data) => console.log(data)).catch((err) => console.log(err));

const transporter = nodemailer.createTransport(config);

transporter
  .verify()
  .then(() => {
    console.log("Ready to send emails");
  })
  .catch((err) => {
    console.log("Error configuring mailer", err);
  });
