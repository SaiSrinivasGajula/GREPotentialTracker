import nodemailer from 'nodemailer';
import { Lead } from '@shared/schema';
import { log } from './vite';

// Create email transporter with fallback mechanism
let transporter: nodemailer.Transporter;

// Log all SMTP settings for debugging (without showing the full password)
log(`SMTP_HOST: ${process.env.SMTP_HOST}`, 'email');
log(`SMTP_PORT: ${process.env.SMTP_PORT}`, 'email');
log(`SMTP_SECURE: ${process.env.SMTP_SECURE}`, 'email');
log(`SMTP_USER: ${process.env.SMTP_USER}`, 'email');
log(`SMTP_FROM: ${process.env.SMTP_FROM}`, 'email');
log(`SMTP_PASSWORD: ${process.env.SMTP_PASSWORD ? '[password set]' : '[password missing]'}`, 'email');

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
    },
    debug: true, // Enable debug output
    logger: true  // Log information to the console
  });
  
  log('Email transport created with provided credentials', 'email');
  
  // Verify the connection configuration
  transporter.verify(function(error, success) {
    if (error) {
      log(`SMTP verification failed: ${error instanceof Error ? error.message : String(error)}`, 'email');
    } else {
      log(`SMTP Server is ready to take our messages: ${success}`, 'email');
    }
  });
  
} catch (error) {
  log(`Error creating email transport: ${error instanceof Error ? error.message : String(error)}`, 'email');
  
  // Create a fallback "ethereal" test account for testing
  log('Attempting to create Ethereal test account...', 'email');
  
  nodemailer.createTestAccount((err, account) => {
    if (err) {
      log(`Could not create Ethereal test account: ${err.message}`, 'email');
      
      // Final fallback to a simple transporter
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
    } else {
      log(`Test account created: ${account.user}`, 'email');
      
      transporter = nodemailer.createTransport({
        host: account.smtp.host,
        port: account.smtp.port,
        secure: account.smtp.secure,
        auth: {
          user: account.user,
          pass: account.pass,
        },
      });
      
      log('Using Ethereal test email transport', 'email');
    }
  });
}

// Log email transport state
log('Email transport initialized and ready to use', 'email');

export interface EmailService {
  sendScoreEmail(lead: Lead): Promise<boolean>;
}

class NodemailerEmailService implements EmailService {
  async sendScoreEmail(lead: Lead): Promise<boolean> {
    try {
      log(`Attempting to send email to: ${lead.email}`, 'email');
      log(`Lead testType: ${lead.testType}`, 'email');
      
      // Determine test type and create appropriate email content
      const isTOEFL = lead.testType === 'TOEFL';
      const isGRE = !isTOEFL;
      
      let html: string;
      
      if (isTOEFL) {
        // TOEFL email template
        html = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background-color: #059669; padding: 20px; color: white; text-align: center; border-radius: 4px 4px 0 0;">
              <h1 style="margin: 0;">Your TOEFL Practice Test Results</h1>
            </div>
            <div style="background-color: #f9fafb; padding: 20px; border-radius: 0 0 4px 4px; border: 1px solid #e5e7eb; border-top: none;">
              <p style="font-size: 16px;">Dear ${lead.name},</p>
              <p style="font-size: 16px;">Thank you for taking the Foreign Jaoo TOEFL practice test. Here are your estimated TOEFL scores:</p>
              
              <div style="background-color: white; border: 1px solid #e5e7eb; border-radius: 4px; padding: 15px; margin-bottom: 20px;">
                <h2 style="color: #059669; margin-top: 0; border-bottom: 1px solid #e5e7eb; padding-bottom: 10px;">Your TOEFL Practice Score</h2>
                <table style="width: 100%; border-collapse: collapse;">
                  <tr>
                    <td style="padding: 10px 0; font-weight: bold;">Reading:</td>
                    <td style="padding: 10px 0; text-align: right; font-weight: bold;">${lead.quantScore || 0}/30</td>
                  </tr>
                  <tr style="background-color: #f9fafb;">
                    <td style="padding: 10px 0; font-weight: bold;">Listening:</td>
                    <td style="padding: 10px 0; text-align: right; font-weight: bold;">-/30</td>
                  </tr>
                  <tr>
                    <td style="padding: 10px 0; font-weight: bold;">Speaking:</td>
                    <td style="padding: 10px 0; text-align: right; font-weight: bold;">-/30</td>
                  </tr>
                  <tr style="background-color: #f9fafb;">
                    <td style="padding: 10px 0; font-weight: bold;">Writing:</td>
                    <td style="padding: 10px 0; text-align: right; font-weight: bold;">-/30</td>
                  </tr>
                  <tr>
                    <td style="padding: 10px 0; font-size: 18px; font-weight: bold; color: #059669;">Total Score:</td>
                    <td style="padding: 10px 0; text-align: right; font-size: 18px; font-weight: bold; color: #059669;">${lead.totalScore || 0}/120</td>
                  </tr>
                </table>
              </div>

              <p style="font-size: 16px;">What do these scores mean?</p>
              <ul style="font-size: 16px;">
                <li><strong>Reading:</strong> Measures your ability to understand academic texts and passages.</li>
                <li><strong>Listening:</strong> Evaluates comprehension of spoken English in academic settings.</li>
                <li><strong>Speaking:</strong> Assesses your ability to speak clearly and coherently.</li>
                <li><strong>Writing:</strong> Tests your ability to write clearly and effectively.</li>
              </ul>
              
              <p style="font-size: 16px;">This is a practice test result based on the Reading section only. The actual TOEFL iBT includes all four sections and provides a more comprehensive assessment.</p>
              
              <div style="background-color: #ecfdf5; border-left: 4px solid #059669; padding: 15px; margin: 20px 0;">
                <p style="margin: 0; font-size: 16px;"><strong>Next Steps:</strong> Our advisors will reach out to you soon to discuss your study abroad options and provide personalized TOEFL preparation strategies.</p>
              </div>
              
              <div style="text-align: center; margin-top: 30px;">
                <a href="#" style="display: inline-block; background-color: #059669; color: white; text-decoration: none; padding: 12px 24px; border-radius: 4px; font-weight: bold; margin-right: 10px;">Get Full TOEFL Course</a>
                <a href="#" style="display: inline-block; background-color: white; color: #059669; text-decoration: none; padding: 12px 24px; border-radius: 4px; font-weight: bold; border: 1px solid #059669;">Book a Consultation</a>
              </div>
              
              <p style="font-size: 14px; color: #6b7280; margin-top: 30px; text-align: center;">
                If you have any questions, please contact us at info@foreignjaoo.com<br>
                © 2025 Foreign Jaoo. All rights reserved.
              </p>
            </div>
          </div>
        `;
      } else {
        // GRE email template
        html = `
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
              © 2025 Foreign Jaoo. All rights reserved.
            </p>
          </div>
        </div>
        `;
      }

      // Prepare the from field correctly
      let fromEmail = process.env.SMTP_FROM || 'info@foreignjaoo.com';
      // If SMTP_FROM contains both a name and an email, parse it
      if (fromEmail.includes(' ') && !fromEmail.includes('"') && !fromEmail.includes('<')) {
        const parts = fromEmail.split(' ');
        const email = parts.pop() || '';
        const name = parts.join(' ');
        fromEmail = `"${name}" <${email}>`;
      } else if (!fromEmail.includes('<')) {
        // If it's just an email without brackets, format it properly
        fromEmail = `"Foreign Jaoo" <${fromEmail}>`;
      }
      
      // Send the email
      const mailOptions = {
        from: fromEmail,
        to: lead.email,
        subject: isTOEFL ? 'Your TOEFL Practice Test Results' : 'Your GRE Assessment Results',
        html: html,
      };
      
      log(`Mail options: ${JSON.stringify({...mailOptions, html: '[HTML content]'})}`, 'email');
      
      const info = await transporter.sendMail(mailOptions);

      log(`Email sent: ${info.messageId}`, 'email');
      
      // If using Ethereal, provide the URL to view the email
      if (info.messageUrl) {
        log(`Preview URL: ${info.messageUrl}`, 'email');
      }
      
      // Add detailed delivery info
      if (info.accepted && info.accepted.length > 0) {
        log(`Accepted recipients: ${info.accepted.join(', ')}`, 'email');
      }
      
      if (info.rejected && info.rejected.length > 0) {
        log(`Rejected recipients: ${info.rejected.join(', ')}`, 'email');
      }
      
      return true;
    } catch (error) {
      log(`Failed to send email: ${error instanceof Error ? error.message : String(error)}`, 'email');
      
      if (error instanceof Error && error.stack) {
        log(`Error stack: ${error.stack}`, 'email');
      }
      
      return false;
    }
  }
}

export const emailService = new NodemailerEmailService();