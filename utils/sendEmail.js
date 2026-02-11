import nodmailer from 'nodemailer';

const sendEmail = async (toString, subject, html) => {
    const transporter = nodemailer.createTransporter({
        service: "gamil",
        auth: {
            user : process.env.EMAIL_USER,
            pass : process.env.EMAIL_PASS,
        },
    });
    await transporter.sendMail({
        from: `"Support Team" <${process.env.EMAIL_USER}>`,
        to,
        subject,
        html,   
    });
}