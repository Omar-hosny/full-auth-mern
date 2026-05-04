export const VERIFICATION_EMAIL_TEMPLATE = (verificationToken) => {
  const verificationUrl = `${process.env.FRONTEND_URL}/verify-email/${verificationToken}`;

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
      <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <tr>
          <td style="background-color: #ffffff; border-radius: 8px; padding: 40px; text-align: center;">
            <h1 style="color: #333333; margin-bottom: 10px;">Verify Your Email</h1>
            <p style="color: #666666; font-size: 16px; line-height: 24px; margin-bottom: 30px;">
              Thanks for signing up! Click the button below to verify your email address.
            </p>
            <a href="${verificationUrl}"
               style="display: inline-block; padding: 14px 32px; background-color: #4CAF50; color: #ffffff;
                      text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: bold;">
              Verify Email
            </a>
            <p style="color: #999999; font-size: 14px; margin-top: 30px; line-height: 20px;">
              If you didn't create an account, you can safely ignore this email.<br/>
              This link expires in 24 hours.
            </p>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
};

export const RESET_PASSWORD_EMAIL_TEMPLATE = (resetPasswordToken) => {
  const forgetPasswordUrl = `${process.env.FRONTEND_URL}/forget-password/${resetPasswordToken}`;
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
       <div style="margin: 0 auto; padding: 20px; display: flex; justify-content: center; gap: 1rem; align-items: center; flex-direction: column;">
        <h1>Auth App</h1>
      </div>
      <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <tr>
          <td style="background-color: #ffffff; border-radius: 8px; padding: 40px; text-align: center;">
            <h1 style="color: #333333; margin-bottom: 10px;">Reset Your Password</h1>
            <p style="color: #666666; font-size: 16px; line-height: 24px; margin-bottom: 30px;">
              Click the button below to reset your password.
            </p>
            <a href="${forgetPasswordUrl}"
               style="display: inline-block; padding: 14px 32px; background-color: #4CAF50; color: #ffffff;
                      text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: bold;">
              Reset Password
            </a>
            <p style="color: #999999; font-size: 14px; margin-top: 30px; line-height: 20px;">
              If you didn't create an account, you can safely ignore this email.<br/>
              This link expires in 24 hours.
            </p>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
};

export const WELCOME_EMAIL_TEMPLATE = (userName) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
      <div style="margin: 0 auto; padding: 20px; display: flex; justify-content: center; gap: 1rem; align-items: center; flex-direction: column;">
        <h1>Auth App</h1>
      </div>
      <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <tr>
          <td style="background-color: #ffffff; border-radius: 8px; padding: 40px; text-align: center;">
            <h1 style="color: #333333; margin-bottom: 10px;">Welcome to Auth App!</h1>
            <p style="color: #666666; font-size: 16px; line-height: 24px; margin-bottom: 30px;">
              Hi ${userName}, welcome to Auth App! We're excited to have you on board.
            </p>
            <p style="color: #666666; font-size: 16px; line-height: 24px; margin-bottom: 30px;">
              You can now login to your account and explore all the features our app has to offer.
            </p>
            <a href="${process.env.FRONTEND_URL}/signin"
               style="display: inline-block; padding: 14px 32px; background-color: #4CAF50; color: #ffffff;
                      text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: bold;">
              Login to Your Account
            </a>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
};

export const PASSWORD_RESET_SUCCESS_EMAIL_TEMPLATE = (userName) => {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #f4f4f4;">
      <div style="margin: 0 auto; padding: 20px; display: flex; justify-content: center; gap: 1rem; align-items: center; flex-direction: column;">
        <h1>Auth App</h1>
      </div>
      <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; padding: 20px;">
        <tr>
          <td style="background-color: #ffffff; border-radius: 8px; padding: 40px; text-align: center;">
            <h1 style="color: #333333; margin-bottom: 10px;">Password Reset Successful</h1>
            <p style="color: #666666; font-size: 16px; line-height: 24px; margin-bottom: 30px;">
              Hi ${userName}, your password has been reset successfully.
            </p>
            <p style="color: #666666; font-size: 16px; line-height: 24px; margin-bottom: 30px;">
              You can now login to your account with your new password.
            </p>
            <a href="${process.env.FRONTEND_URL}/signin"
               style="display: inline-block; padding: 14px 32px; background-color: #4CAF50; color: #ffffff;
                      text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: bold;">
              Login to Your Account
            </a>
          </td>
        </tr>
      </table>
    </body>
    </html>
  `;
};
