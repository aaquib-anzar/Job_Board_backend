const nodemailer = require("nodemailer")
const {EMAIL_USER, EMAIL_PASSWORD} = require("./config")

const sendMail = async(to, subject, text, html = null) => {
try {
    const transporter = nodemailer.createTransport({
        service:"gmail",
        auth:{
            user:EMAIL_USER,
            pass:EMAIL_PASSWORD
        }
    })
    const mailOptions = {
        from: `"Job Board" <${EMAIL_USER}>`,
        to,
        subject,
        text,
        ...(html && {html})
    }
    const result = await transporter.sendMail(mailOptions)
    console.log(`✅ Email sent to ${to}`);
    return result
} catch (error) {
    console.error("❌ Email Error:", error.message);
}
}

module.exports = sendMail