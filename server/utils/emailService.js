import nodemailer from 'nodemailer';

// Try OAuth2 authentication instead of basic auth
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Alternative: Try with explicit xoauth2 if basic auth fails
const transporter2 = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  },
  tls: {
    rejectUnauthorized: false
  }
});

// Try the first transporter, fall back to second if needed
let activeTransporter = transporter;

// Verify transporter connection on startup (don't crash on error)
transporter.verify((error, success) => {
  if (error) {
    console.log('\n⚠️  Transporter 1 failed, trying fallback...\n');
    transporter2.verify((error2, success2) => {
      if (error2) {
        console.error('❌ [Email Service] Both methods failed!');
        console.error(`\n📧 Current credentials:`);
        console.error(`   Email: ${process.env.EMAIL_USER}`);
        console.error(`   Password Length: ${process.env.EMAIL_PASS ? process.env.EMAIL_PASS.length : 'MISSING'} chars`);
        console.error(`\n⚠️  IMPORTANT - Try these steps:\n`);
        console.error(`   1. Go to: https://myaccount.google.com/security`);
        console.error(`   2. Check that "2-Step Verification" is ENABLED`);
        console.error(`   3. Go to: https://myaccount.google.com/apppasswords`);
        console.error(`   4. Make sure you're in the right account`);
        console.error(`   5. Delete ALL existing Mail app passwords`);
        console.error(`   6. Create a NEW app password for: Mail + Windows Computer`);
        console.error(`   7. Copy EXACTLY (no spaces): abcd efgh ijkl mnop`);
        console.error(`   8. Remove all spaces when pasting to .env\n`);
        console.error(`   Code 1: ${error.code}`);
        console.error(`   Code 2: ${error2.code}\n`);
      } else {
        activeTransporter = transporter2;
        console.log('✅ [Email Service] Using fallback transporter (STARTTLS port 587)');
        console.log(`   Using: ${process.env.EMAIL_USER}`);
        console.log('   OTP emails will be sent!\n');
      }
    });
  } else if (success) {
    activeTransporter = transporter;
    console.log('\n✅ [Email Service] Gmail READY! (Using port 465 SSL)');
    console.log(`   Using: ${process.env.EMAIL_USER}`);
    console.log('   OTP emails will be sent to users!\n');
  }
});

export const sendOTPEmail = async (email, otp, fullName) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Email Verification - TMS',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 10px 10px 0 0; color: white;">
            <h2 style="margin: 0; font-size: 24px;">TMS - Truck Management System</h2>
          </div>
          
          <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; border: 1px solid #ddd;">
            <p style="color: #333; font-size: 16px;">Hi ${fullName},</p>
            
            <p style="color: #666; font-size: 14px; line-height: 1.6;">
              Thank you for registering with TMS. Please verify your email address using the OTP below:
            </p>
            
            <div style="background: #ffffff; border: 2px solid #00BCD4; border-radius: 8px; padding: 20px; text-align: center; margin: 25px 0;">
              <p style="margin: 0; color: #999; font-size: 12px; margin-bottom: 10px;">VERIFICATION CODE</p>
              <p style="margin: 0; font-size: 32px; font-weight: bold; color: #00BCD4; letter-spacing: 8px;">${otp}</p>
            </div>
            
            <p style="color: #999; font-size: 13px;">This OTP will expire in 10 minutes.</p>
            
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;">
              <p style="color: #999; font-size: 12px; margin: 0;">
                If you didn't request this email, please ignore it or contact support.
              </p>
              <p style="color: #999; font-size: 12px; margin: 10px 0 0 0;">
                © 2024 TMS. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      `
    };

    const info = await activeTransporter.sendMail(mailOptions);
    console.log(`✅ OTP email sent to ${email}`);
    return { success: true, message: 'OTP sent successfully', testOTP: false };
  } catch (error) {
    console.log(`📱 OTP for ${email}: Using test mode (Gmail unavailable)`);
    // In development, fall back to test OTP
    return { success: false, message: 'Email sending failed - test OTP available', testOTP: true };
  }
};

export const sendVerificationSuccessEmail = async (email, fullName) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Email Verified Successfully - TMS',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 20px; border-radius: 10px 10px 0 0; color: white;">
            <h2 style="margin: 0; font-size: 24px;">TMS - Truck Management System</h2>
          </div>
          
          <div style="background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; border: 1px solid #ddd;">
            <p style="color: #333; font-size: 16px;">Hi ${fullName},</p>
            
            <p style="color: #666; font-size: 14px; line-height: 1.6;">
              ✓ Your email has been verified successfully!
            </p>
            
            <p style="color: #666; font-size: 14px; line-height: 1.6;">
              Your account is now active and you can start using TMS. Log in with your credentials to get started.
            </p>
            
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;">
              <p style="color: #999; font-size: 12px; margin: 0;">
                © 2024 TMS. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    return { success: true, message: 'Verification email sent' };
  } catch (error) {
    // Silently fail - verification is already complete
    return { success: false, message: 'Notification email failed' };
  }
};
