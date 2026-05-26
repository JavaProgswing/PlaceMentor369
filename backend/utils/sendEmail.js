import nodemailer from "nodemailer";

export const sendStatusEmail = async (studentEmail, studentName, jobTitle, companyName, status) => {
  try {
    const transporter = nodemailer.createTransport({
      service: process.env.EMAIL_SERVICE || 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: studentEmail,
      subject: `Update regarding your application for ${jobTitle} at ${companyName}`,
      html: `
        <h3>Application Status Update</h3>
        <p>Dear ${studentName},</p>
        <p>Your application for the position of <strong>${jobTitle}</strong> at <strong>${companyName}</strong> has been updated.</p>
        <p>Current Status: <strong>${status.toUpperCase()}</strong></p>
        <br/>
        <p>Best Regards,</p>
        <p>PlacementorAI Team</p>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log(`Email sent to ${studentEmail}`);
  } catch (error) {
    console.error("Error sending email:", error);
  }
};
