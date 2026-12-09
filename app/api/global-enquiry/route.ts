import { type NextRequest, NextResponse } from 'next/server'
import { createMailTransporter, getFromHeader, getOwnerEmail, isMailConfigured } from '@/lib/mail'

type GlobalEnquiryPayload = {
  name: string
  email: string
  phone: string
  company: string
  country?: string
  industry?: string
  service?: string
  transactions?: string
  entityType?: string
  message?: string
  market: 'global' | 'uae'
  pageUrl?: string
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<GlobalEnquiryPayload>
    const name = body.name?.trim() || ''
    const email = body.email?.trim().toLowerCase() || ''
    const phone = body.phone?.trim() || ''
    const company = body.company?.trim() || ''
    const market = body.market === 'uae' ? 'uae' : 'global'

    if (!name || !email || !phone || !company) {
      return NextResponse.json(
        { success: false, message: 'Name, email, phone and company are required.' },
        { status: 400 },
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ success: false, message: 'Please enter a valid email address.' }, { status: 400 })
    }

    if (!isMailConfigured()) {
      return NextResponse.json(
        { success: false, message: 'Email service is not configured. Please contact support.' },
        { status: 500 },
      )
    }

    const marketLabel = market === 'uae' ? 'FinMates Global — UAE' : 'FinMates Global'
    const payload = {
      name: escapeHtml(name),
      email: escapeHtml(email),
      phone: escapeHtml(phone),
      company: escapeHtml(company),
      country: escapeHtml(body.country?.trim() || ''),
      industry: escapeHtml(body.industry?.trim() || ''),
      service: escapeHtml(body.service?.trim() || ''),
      transactions: escapeHtml(body.transactions?.trim() || ''),
      entityType: escapeHtml(body.entityType?.trim() || ''),
      message: escapeHtml(body.message?.trim() || ''),
      pageUrl: escapeHtml(body.pageUrl?.trim() || ''),
      market: marketLabel,
    }

    const transporter = createMailTransporter()
    const ownerEmail = getOwnerEmail()

    await transporter.sendMail({
      from: getFromHeader(),
      to: ownerEmail,
      subject: `${marketLabel} Enquiry: ${name}`,
      replyTo: email,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; padding: 20px; color: #111827;">
          <h2 style="margin: 0 0 8px; color: #003b8d;">New ${marketLabel} Enquiry</h2>
          <p style="margin: 0 0 20px; color: #4b5563;">Submitted from ${payload.pageUrl || 'website'}</p>
          <div style="background: #f8fafc; border: 1px solid #e5e7eb; border-radius: 10px; padding: 16px;">
            <p style="margin: 0 0 10px;"><strong>Name:</strong> ${payload.name}</p>
            <p style="margin: 0 0 10px;"><strong>Email:</strong> ${payload.email}</p>
            <p style="margin: 0 0 10px;"><strong>Phone:</strong> ${payload.phone}</p>
            <p style="margin: 0 0 10px;"><strong>Company:</strong> ${payload.company}</p>
            <p style="margin: 0 0 10px;"><strong>Country / Entity:</strong> ${payload.country || payload.entityType || '—'}</p>
            <p style="margin: 0 0 10px;"><strong>Industry:</strong> ${payload.industry || '—'}</p>
            <p style="margin: 0 0 10px;"><strong>Service:</strong> ${payload.service || '—'}</p>
            <p style="margin: 0 0 10px;"><strong>Monthly transactions:</strong> ${payload.transactions || '—'}</p>
            <p style="margin: 0;"><strong>Message:</strong> ${payload.message || '—'}</p>
          </div>
        </div>
      `,
    })

    await transporter.sendMail({
      from: getFromHeader(),
      to: email,
      subject: 'We received your FinMates Global enquiry',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 640px; margin: 0 auto; padding: 20px; color: #111827;">
          <div style="background: linear-gradient(135deg, #003b8d 0%, #008bd0 100%); border-radius: 12px; padding: 24px; color: #ffffff;">
            <h2 style="margin: 0 0 8px;">Thank you, ${payload.name}!</h2>
            <p style="margin: 0; color: #dbeafe;">We have received your enquiry. Our team will contact you within one business day.</p>
          </div>
          <p style="margin-top: 20px; color: #6b7280; font-size: 13px;">This is an automated confirmation from FinMates Global.</p>
        </div>
      `,
    })

    return NextResponse.json({
      success: true,
      message: 'Thanks! Your enquiry has been submitted successfully.',
    })
  } catch (error) {
    console.error('Global enquiry submission error:', error)
    return NextResponse.json(
      { success: false, message: 'Failed to submit your enquiry. Please try again.' },
      { status: 500 },
    )
  }
}
