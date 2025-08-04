const nodemailer = require("nodemailer")

const sendMail = async(to, subject, text) => {
try {
    const transporter = nodemailer.createTransport({
        service:"gmail",
        auth:{
            user:process.env.EMAIL_USER,
            pass:process.env.EMAIL_PASSWORD
        }
    })
    const mailOptions = {
        from: `"Job Board" <${process.env.EMAIL_USER}>`,
        to,
        subject,
        text
    }
    await transporter.sendMail(mailOptions)
    console.log(`✅ Email sent to ${to}`);
} catch (error) {
    console.error("❌ Email Error:", error.message);
}
}

module.exports = sendMail