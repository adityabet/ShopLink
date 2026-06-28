import twilio from 'twilio'

const isDemoMode = !process.env.TWILIO_ACCOUNT_SID || process.env.TWILIO_ACCOUNT_SID.includes('xxxx')

let twilioClient = null

if (!isDemoMode) {
  twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
} else {
  console.log('[Twilio] Running in DEMO mode — messages will be logged only')
}

export const sendWhatsApp = async (to, message) => {
  if (isDemoMode) {
    console.log(`[TWILIO DEMO] WhatsApp to ${to}: ${message}`)
    return { sid: 'DEMO_SID', status: 'demo' }
  }
  return twilioClient.messages.create({
    from: process.env.TWILIO_WHATSAPP_FROM,
    to: `whatsapp:${to}`,
    body: message,
  })
}

export const sendSMS = async (to, message) => {
  if (isDemoMode) {
    console.log(`[TWILIO DEMO] SMS to ${to}: ${message}`)
    return { sid: 'DEMO_SID', status: 'demo' }
  }
  return twilioClient.messages.create({
    from: process.env.TWILIO_PHONE_FROM,
    to,
    body: message,
  })
}
