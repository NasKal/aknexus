import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'

// Environment variables
const RESEND_API_KEY = process.env.RESEND_API_KEY
const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL || 'athkaloulis@gmail.com'

// Initialize Resend if API key is available
const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null

// Validation schema
const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  consent: z.boolean().refine((val) => val === true, 'Consent is required'),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate request body
    const validatedData = contactSchema.parse(body)
    
    const { name, email, phone, budget, message } = validatedData

    if (resend && RESEND_API_KEY) {
      // Send email using Resend
      try {
        await resend.emails.send({
          from: 'AK Nexus Contact Form <noreply@aknexus.com>',
          to: [CONTACT_TO_EMAIL],
          replyTo: [email],
          subject: `New Contact Form Submission from ${name}`,
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #9400ff; border-bottom: 2px solid #9400ff; padding-bottom: 10px;">
                New Contact Form Submission
              </h2>
              
              <div style="margin: 20px 0;">
                <h3 style="color: #333; margin-bottom: 5px;">Contact Information</h3>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ''}
                ${budget ? `<p><strong>Budget:</strong> ${budget}</p>` : ''}
              </div>

              <div style="margin: 20px 0;">
                <h3 style="color: #333; margin-bottom: 5px;">Message</h3>
                <div style="background-color: #f5f5f5; padding: 15px; border-radius: 5px;">
                  ${message.replace(/\n/g, '<br>')}
                </div>
              </div>

              <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #666; font-size: 12px;">
                <p>This message was sent from the AK Nexus website contact form.</p>
                <p>Sent at: ${new Date().toLocaleString()}</p>
              </div>
            </div>
          `,
        })

        console.log('✅ Email sent successfully via Resend')
        return NextResponse.json({ success: true, message: 'Email sent successfully' })
      } catch (emailError) {
        console.error('❌ Failed to send email via Resend:', emailError)
        return NextResponse.json(
          { error: 'Failed to send email. Please try again.' },
          { status: 500 }
        )
      }
    } else {
      // Mock mode - log to console
      console.log('📧 MOCK EMAIL MODE - Contact form submission:')
      console.log('─'.repeat(50))
      console.log(`From: ${name} (${email})`)
      console.log(`Phone: ${phone || 'Not provided'}`)
      console.log(`Budget: ${budget || 'Not specified'}`)
      console.log(`Message: ${message}`)
      console.log('─'.repeat(50))
      console.log('💡 To enable actual email sending, set RESEND_API_KEY in your environment variables')
      
      return NextResponse.json({ 
        success: true, 
        message: 'Message received (development mode)',
        note: 'In production, this would send a real email'
      })
    }
  } catch (error) {
    console.error('❌ Contact form error:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      )
    }
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}