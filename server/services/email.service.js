import { transporter } from '../config/email.config.js';
import ApiError from '../utils/apiError.utils.js';

// Send OTP for email verification
export const sendVerificationEmail = async ({
    email,
    firstName,
    verificationCode
}) => {
    try {
        const info = await transporter.sendMail({
            from: process.env.EMAIL_FROM,
            to: email,
            subject: 'Numly Verification',
            html: `
                <div style='font-family: Arial, sans-serif;'>
                    <h2>Hello ${firstName}</h2>

                    <p>Your Numly verification code is:</p>

                    <h1 style='color: #1e88e5;'>
                        ${verificationCode}
                    </h1>

                    <p>This code expires in 10 minutes.</p>

                    <p>
                        If you did not create a Numly account,
                        you can ignore this email.
                    </p>
                </div>
            `
        });

        console.log('✅ Verification email sent:', info.messageId);

        return info;
    } catch (error) {
        console.error('❌ Email failed:', error);

        throw new ApiError(
            500,
            'Failed to send verification email.'
        );
    }
};

// Password reset mail
export const sendPasswordResetMail = async (
    email,
    fullName,
    resetCode
) => {
    const subject = 'Numly Password Reset Code';

    const html = `
        <div style='
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
        '>

            <p>
                Hi ${fullName},
            </p>

            <p>
                We received a request to reset the password
                for your Numly account.
            </p>

            <p>
                Your password reset code is:
            </p>

            <div style='
                margin: 25px 0;
                padding: 18px;
                text-align: center;
                background: #f5f5f5;
                border-radius: 10px;
            '>
                <strong style='
                    font-size: 28px;
                    letter-spacing: 8px;
                '>
                    ${resetCode}
                </strong>
            </div>

            <p>
                This code will expire in
                <strong>10 minutes</strong>.
            </p>

            <p>
                If you did not request a password reset,
                you can safely ignore this email.
            </p>

            <p>
                Thank you for using <strong>Numly</strong>.
            </p>

            <hr style='
                border: none;
                border-top: 1px solid #ddd;
                margin: 25px 0;
            '>

            <p style='
                font-size: 12px;
                color: #777;
            '>
                This is an automated email. Please do not reply
                to this message.
            </p>

        </div>
    `;

    const info = await transporter.sendMail({
        from: process.env.EMAIL_FROM,
        to: email,
        subject,
        html
    });

    return info;
};