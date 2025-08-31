'use server'

import nodemailer from 'nodemailer'

interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  tls: {
    rejectUnauthorized: false
  }
})


const getEmailTemplate = (name: string, email: string, subject: string, message: string) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Contact Form Message</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: linear-gradient(135deg, #ff6b35 0%, #f7931e 50%, #ff4081 100%); min-height: 100vh;">
  <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
    <div style="background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
      <div style="background: linear-gradient(135deg, #ff6b35 0%, #f7931e 50%, #ff4081 100%); padding: 30px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 28px; font-weight: 600;">New Contact Message</h1>
        <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0; font-size: 16px;">From your portfolio website</p>
      </div>
      
      <div style="padding: 30px;">
        <div style="margin-bottom: 25px;">
          <h3 style="color: #1a1a1a; margin: 0 0 8px 0; font-size: 18px; font-weight: 600;">Contact Details</h3>
          <div style="background: #f8f9fa; padding: 15px; border-radius: 8px; border-left: 4px solid #ff6b35;">
            <p style="margin: 0 0 8px 0; color: #1a1a1a;"><strong>Name:</strong> ${name}</p>
            <p style="margin: 0 0 8px 0; color: #1a1a1a;"><strong>Email:</strong> ${email}</p>
            <p style="margin: 0; color: #1a1a1a;"><strong>Subject:</strong> ${subject}</p>
          </div>
        </div>
        
        <div style="margin-bottom: 25px;">
          <h3 style="color: #1a1a1a; margin: 0 0 12px 0; font-size: 18px; font-weight: 600;">Message</h3>
          <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; border-left: 4px solid #ff4081;">
            <p style="margin: 0; color: #1a1a1a; line-height: 1.6; white-space: pre-wrap;">${message}</p>
          </div>
        </div>
        
        <div style="text-align: center; padding-top: 20px; border-top: 1px solid #e5e7eb;">
          <p style="color: #6b7280; margin: 0; font-size: 14px;">
            Received on ${new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}
          </p>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
`

const getAutoReplyTemplate = (name: string) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank you for contacting me</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: linear-gradient(135deg, #ff6b35 0%, #f7931e 50%, #ff4081 100%); min-height: 100vh;">
  <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
    <div style="background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.1);">
      <div style="background: linear-gradient(135deg, #ff6b35 0%, #f7931e 50%, #ff4081 100%); padding: 30px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 28px; font-weight: 600;">Thank You!</h1>
        <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0; font-size: 16px;">Your message has been received</p>
      </div>
      
      <div style="padding: 30px;">
        <p style="color: #1a1a1a; margin: 0 0 20px 0; font-size: 18px; font-weight: 500;">Hi ${name},</p>
        
        <p style="color: #1a1a1a; margin: 0 0 20px 0; line-height: 1.6;">
          Thank you for reaching out! I've received your message and I'm excited to learn more about your project or opportunity.
        </p>
        
        <p style="color: #1a1a1a; margin: 0 0 20px 0; line-height: 1.6;">
          I typically respond to all inquiries within 24-48 hours. In the meantime, feel free to check out my latest work on my portfolio or connect with me on LinkedIn.
        </p>
        
        <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #ff6b35;">
          <p style="margin: 0 0 10px 0; color: #1a1a1a; font-weight: 600;">What's next?</p>
          <ul style="margin: 0; padding-left: 20px; color: #1a1a1a;">
            <li style="margin-bottom: 8px;">I'll review your message carefully</li>
            <li style="margin-bottom: 8px;">I'll get back to you with a detailed response</li>
            <li>We can schedule a call if needed</li>
          </ul>
        </div>
        
        <p style="color: #1a1a1a; margin: 0 0 25px 0; line-height: 1.6;">
          Looking forward to connecting with you soon!
        </p>
        
        <div style="text-align: center; padding: 20px; background: linear-gradient(135deg, #ff6b35 0%, #f7931e 50%, #ff4081 100%); border-radius: 8px;">
          <p style="color: white; margin: 0 0 10px 0; font-size: 18px; font-weight: 600;">Emmanuel Ugwu</p>
          <p style="color: rgba(255,255,255,0.9); margin: 0; font-size: 14px;">Software Developer</p>
        </div>
        
        <div style="text-align: center; padding-top: 20px; border-top: 1px solid #e5e7eb; margin-top: 25px;">
          <p style="color: #6b7280; margin: 0; font-size: 14px;">
            This is an automated response. Please do not reply to this email.
          </p>
        </div>
      </div>
    </div>
  </div>
</body>
</html>
`

export async function sendContactEmail(formData: ContactFormData) {
  try {
    // Send email to you
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `Portfolio Contact: ${formData.subject}`,
      html: getEmailTemplate(formData.name, formData.email, formData.subject, formData.message),
    })

    // Send auto-reply to user
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: formData.email,
      subject: 'Thank you for contacting me - Emmanuel Ugwu',
      html: getAutoReplyTemplate(formData.name),
    })

    return { success: true }
  } catch (error) {
    console.error('Email sending failed:', error)
    throw new Error('Failed to send email')
  }
}