import nodemailer from 'nodemailer';
import { Lead } from '@shared/schema';
import { log } from './vite';

// Create email transporter with fallback mechanism
let transporter: nodemailer.Transporter;

try {
  // Try to create a real transporter with the provided credentials
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_SECURE === 'true',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
    tls: {
      // Don't fail on invalid certs
      rejectUnauthorized: false
    }
  });
  
  log('Email transport created with provided credentials', 'email');
} catch (error) {
  log(`Error creating email transport: ${error instanceof Error ? error.message : String(error)}`, 'email');
  
  // Create a fallback "ethereal" test account
  transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    secure: false,
    auth: {
      user: 'ethereal.user@ethereal.email',
      pass: 'ethereal_pass',
    },
  });
  
  log('Using fallback email transport for development', 'email');
}

// Don't verify - we'll handle errors during send operations
log('Email transport initialized and ready to use', 'email');

export interface EmailService {
  sendScoreEmail(lead: Lead): Promise<boolean>;
}

class NodemailerEmailService implements EmailService {
  async sendScoreEmail(lead: Lead): Promise<boolean> {
    try {
      // Create HTML for the score email
      const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background-color: #3b82f6; padding: 20px; color: white; text-align: center; border-radius: 4px 4px 0 0;">
            <h1 style="margin: 0;">Your GRE Assessment Results</h1>
          </div>
          <div style="background-color: #f9fafb; padding: 20px; border-radius: 0 0 4px 4px; border: 1px solid #e5e7eb; border-top: none;">
            <p style="font-size: 16px;">Dear ${lead.name},</p>
            <p style="font-size: 16px;">Thank you for taking the Foreign Jaoo GRE assessment. Here are your estimated GRE scores:</p>
            
            <div style="background-color: white; border: 1px solid #e5e7eb; border-radius: 4px; padding: 15px; margin-bottom: 20px;">
              <h2 style="color: #3b82f6; margin-top: 0; border-bottom: 1px solid #e5e7eb; padding-bottom: 10px;">Your Estimated GRE Score</h2>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 10px 0; font-weight: bold;">Quantitative Reasoning:</td>
                  <td style="padding: 10px 0; text-align: right; font-weight: bold;">${lead.quantScore}/170</td>
                </tr>
                <tr style="background-color: #f9fafb;">
                  <td style="padding: 10px 0; font-weight: bold;">Verbal Reasoning:</td>
                  <td style="padding: 10px 0; text-align: right; font-weight: bold;">${lead.verbalScore}/170</td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; font-size: 18px; font-weight: bold; color: #3b82f6;">Total Score:</td>
                  <td style="padding: 10px 0; text-align: right; font-size: 18px; font-weight: bold; color: #3b82f6;">${lead.totalScore}/340</td>
                </tr>
              </table>
            </div>
            
            <p style="font-size: 16px;">What do these scores mean?</p>
            <ul style="font-size: 16px;">
              <li><strong>Quantitative Reasoning:</strong> Measures your ability to solve mathematical problems and interpret data.</li>
              <li><strong>Verbal Reasoning:</strong> Evaluates your comprehension of written material and critical thinking skills.</li>
            </ul>
            
            <p style="font-size: 16px;">Keep in mind that this is just an estimate based on a short sample test. The actual GRE exam is more comprehensive.</p>
            
            <div style="background-color: #eff6ff; border-left: 4px solid #3b82f6; padding: 15px; margin: 20px 0;">
              <p style="margin: 0; font-size: 16px;"><strong>Next Steps:</strong> Our advisors will reach out to you soon to discuss your study abroad options and how to improve your GRE score if needed.</p>
            </div>
            
            <div style="text-align: center; margin-top: 30px;">
              <a href="#" style="display: inline-block; background-color: #3b82f6; color: white; text-decoration: none; padding: 12px 24px; border-radius: 4px; font-weight: bold; margin-right: 10px;">Explore Study Options</a>
              <a href="#" style="display: inline-block; background-color: white; color: #3b82f6; text-decoration: none; padding: 12px 24px; border-radius: 4px; font-weight: bold; border: 1px solid #3b82f6;">Book a Consultation</a>
            </div>
            
            <p style="font-size: 14px; color: #6b7280; margin-top: 30px; text-align: center;">
              If you have any questions, please contact us at info@foreignjaoo.com<br>
              © ${new Date().getFullYear()} Foreign Jaoo. All rights reserved.
            </p>
          </div>
        </div>
      `;

      // Send the email
      const info = await transporter.sendMail({
        from: `"Foreign Jaoo" <${process.env.SMTP_FROM || 'info@foreignjaoo.com'}>`,
        to: lead.email,
        subject: 'Your GRE Assessment Results',
        html: html,
      });

      log(`Email sent: ${info.messageId}`, 'email');
      return true;
    } catch (error) {
      log(`Failed to send email: ${error instanceof Error ? error.message : String(error)}`, 'email');
      return false;
    }
  }
}

export const emailService = new NodemailerEmailService();