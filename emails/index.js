const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.yandex.com',
    port: Number(process.env.SMTP_PORT || 465),
    secure: true,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
});

const send = (message) => transporter.sendMail({ from: process.env.SMTP_USER, ...message }).catch((error) => console.error('Email failed:', error.message));

const sendWelcomeEmail = (email, name) => {
    send({
        to: email,
        subject: 'WhereDidITravel - Thanks for joining!',
        text: `Welcome to the app, ${name}.`
    })
}

const sendCancellationEmail = (email,name) => {
    send({
        to: email,
        subject: 'WhereDidITravel - We\'re sorry you\'re leaving us :(',
        text: `Hey,${name}, it sucks that we have to split our paths. Let us know which feature is missing.`
    })
}

const sendResetPasswordEmail = (email, host, token) => {
    send({
        to: email,
        subject: 'WhereDidITravel - Forgot password / Reset',
        text: `You are receiving this because you (or someone else)
		  have requested the reset of the password for your account.
			Please click on the following link, or copy and paste it
			into your browser to complete the process:
			${host}reset/${token}
			If you did not request this, please ignore this email and
			your password will remain unchanged.`.replace(/		  /g, ''),
    })
}

const sendPasswordChangedEmail = (email) => {
    send({
        to: email,
        subject: 'WhereDidITravel - Password Changed',
        text: `Hello,
		  This email is to confirm that the password for your account has just been changed.
		  If you did not make this change, please hit reply and notify us at once.`.replace(/		  /g, '')
    })
}

module.exports = {
    sendWelcomeEmail,
    sendCancellationEmail,
    sendResetPasswordEmail,
    sendPasswordChangedEmail
}