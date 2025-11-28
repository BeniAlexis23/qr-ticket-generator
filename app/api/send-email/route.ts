import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { to, buyerName, ticketCode, qrData, pdfBase64 } = await request.json()

    console.log("[v0] Email would be sent to:", to)
    console.log("[v0] Buyer:", buyerName)
    console.log("[v0] Ticket:", ticketCode)
    console.log("[v0] PDF attached: Yes")

    // Example with Resend (uncomment and add RESEND_API_KEY to environment variables):
    // import { Resend } from 'resend';
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // const pdfBuffer = Buffer.from(pdfBase64.split(',')[1], 'base64');
    // await resend.emails.send({
    //   from: 'noreply@ticketgenerator.com',
    //   to: to,
    //   subject: `Tu Ticket QR - ${ticketCode}`,
    //   html: `
    //     <h1>Hola ${buyerName}!</h1>
    //     <p>Tu ticket ha sido adquirido exitosamente.</p>
    //     <p>Código: ${ticketCode}</p>
    //     <p>Adjunto encontrarás tu PDF del ticket con el código QR.</p>
    //   `,
    //   attachments: [
    //     {
    //       filename: `${ticketCode}.pdf`,
    //       content: pdfBuffer,
    //     }
    //   ]
    // });

    // Example with Nodemailer (uncomment and configure SMTP variables):
    // import nodemailer from 'nodemailer';
    // const transporter = nodemailer.createTransport({
    //   host: process.env.SMTP_HOST,
    //   port: parseInt(process.env.SMTP_PORT || '587'),
    //   secure: process.env.SMTP_SECURE === 'true',
    //   auth: {
    //     user: process.env.SMTP_USER,
    //     pass: process.env.SMTP_PASSWORD,
    //   },
    // });
    // const pdfBuffer = Buffer.from(pdfBase64.split(',')[1], 'base64');
    // await transporter.sendMail({
    //   from: process.env.SMTP_FROM,
    //   to: to,
    //   subject: `Tu Ticket QR - ${ticketCode}`,
    //   html: `
    //     <h1>Hola ${buyerName}!</h1>
    //     <p>Tu ticket ha sido adquirido exitosamente.</p>
    //     <p>Código: ${ticketCode}</p>
    //   `,
    //   attachments: [
    //     {
    //       filename: `${ticketCode}.pdf`,
    //       content: pdfBuffer,
    //       encoding: 'base64',
    //     }
    //   ]
    // });

    return NextResponse.json({
      success: true,
      message:
        "Email configuration needed. Add Resend, SendGrid, or configure SMTP. See comments in route.ts for examples.",
    })
  } catch (error) {
    console.error("[v0] Error sending email:", error)
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 })
  }
}
