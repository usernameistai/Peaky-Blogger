import type { Request, Response } from "express";
import dotenv from "dotenv";
// import nodemailer from "nodemailer";
import { google } from "googleapis";
const OAuth2 = google.auth.OAuth2;

dotenv.config();

const OAUTH_EMAIL = process.env.OAUTH_EMAIL || '';
const OAUTH_CLIENT_ID = process.env.OAUTH_CLIENT_ID || '';
const OAUTH_CLIENT_SECRET = process.env.OAUTH_CLIENT_SECRET || '';
const OAUTH_REFRESH_TOKEN = process.env.OAUTH_REFRESH_TOKEN || '';

const escapeHtml = (value: string): string =>
  value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> ={
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

  return entities[char];
});

const encodeBase64Url = (value: string): string => 
   Buffer.from(value, "utf8")
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

export const sendEmail = async (req: Request, res: Response) => {
  try {
    const user = req.user;

    if (!user) {
      return res.status(401).json({
        message: "You must be logged in",
        redirect: "/login"
      });
    }

    const { phone, message } = req.body;

    if (
      typeof message !== "string" ||
      !message.trim() ||
      (phone !== undefined && typeof phone !== "string")
    ) {
      return res.status(400).json({
        message: "Please provide a valid message.",
      });
    }

    if (
      !OAUTH_EMAIL ||
      !OAUTH_CLIENT_ID ||
      !OAUTH_CLIENT_SECRET ||
      !OAUTH_REFRESH_TOKEN
    ) {
      throw new Error("Google OAuth environment variables are missing.");
    }

    const oauth2Client = new google.auth.OAuth2(
      OAUTH_CLIENT_ID,
      OAUTH_CLIENT_SECRET,
      "https://developers.google.com/oauthplayground"
    );

    oauth2Client.setCredentials({
      refresh_token: OAUTH_REFRESH_TOKEN,
    });

    const gmail = google.gmail({
      version: "v1",
      auth: oauth2Client,
    });

    const senderEmail = user.email;
    const senderUsername = user.username;

    const safeUsername = escapeHtml(senderUsername);
    const safeEmail = escapeHtml(senderEmail);
    const safePhone = escapeHtml(phone || "Not provided");
    const safeMessage = escapeHtml(message.trim()).replace(/\r?\n/g, "<br>");

    const subject = `Peaky Blogger - New message from ${senderUsername}`;

    const html = `
      <h3>New Peaky Blogger message</h3>
      <p><strong>Username:</strong> ${safeUsername}</p>
      <p><strong>Email:</strong> ${safeEmail}</p>
      <p><strong>Phone:</strong> ${safePhone}</p>
      <hr>
      <p>${safeMessage}</p>
    `;

    const mimeMessage = [
      `From: Peaky Blogger <${OAUTH_EMAIL}>`,
      `To: ${OAUTH_EMAIL}`,
      `Reply-To: ${senderEmail}`,
      `Subject: ${subject}`,
      "MIME-Version: 1.0",
      'Content-Type: text/html; charset="UTF-8"',
      "Content-Transfer-Encoding: base64",
      "",
      Buffer.from(html, "utf8").toString("base64"),
    ].join("\r\n");

    const raw = encodeBase64Url(mimeMessage);

    await gmail.users.messages.send({
      userId: "me",
      requestBody: { raw },
    });

    return res.status(200).json({
      message: "Email sent successfully",
    });
  } catch (err) {
    console.error("Email sending error:", err);

    return res.status(500).json({
      message: "Error sending email.",
    });
  }
}

// const { name, email, phone, message } = req.body;

// const oauth2Client = new OAuth2(
//   OAUTH_CLIENT_ID,
//   OAUTH_CLIENT_SECRET,
//   'https://developers.google.com/oauthplayground'
// );
// oauth2Client.setCredentials({
//   refresh_token: OAUTH_REFRESH_TOKEN
// });
// const { token: accessToken } = await oauth2Client.getAccessToken();

// if (!accessToken) {
//   throw new Error('Unable to obtain Google OAuth access token');
// }

// let transporter = nodemailer.createTransport({
//   service: 'gmail',
//   auth: {
//     type: 'OAuth2',
//     user: OAUTH_EMAIL,
//     clientId: OAUTH_CLIENT_ID,
//     clientSecret: OAUTH_CLIENT_SECRET,
//     refreshToken: OAUTH_REFRESH_TOKEN,
//     accessToken: accessToken?.toString()
//   },
// });

// let mailOptions = {
//   from: email,
//   to: OAUTH_EMAIL,
//   subject: `Peaky Blogger - New message from ${name}-${phone}`,
//   replyTo: email,
//   // email: email,
//   html: `<h4>${email}</h4> <p>The following message is from PeakyBlogger website from ${email} 
//   and the message is:- <br /> <h1>${message}</h1> <br />-- If you want to reply you will have to add their email into the reply </p>`,
// };

// await transporter.sendMail(mailOptions, (err, info) => {
//   if(err) {
//     console.log(err);
//     return res.status(500)
//       .json({ message: err.message || 'Error sending email.' });
//   } else {
//     console.log('Email sent: ' + info.response);
//     // return res.redirect('/contact');
//     return res.status(200)
//       .json({ message: "Email sent successfully" });
//   }
// });