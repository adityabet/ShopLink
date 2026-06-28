import admin from 'firebase-admin'

let db

const initFirebase = () => {
  if (admin.apps.length) return

  // Demo mode: use project ID only (no service account needed for demo)
  if (process.env.NODE_ENV === 'development' && !process.env.FIREBASE_CLIENT_EMAIL) {
    console.log('[Firebase] Running in DEMO mode — using mock Firestore')
    return
  }

  admin.initializeApp({
    credential: admin.credential.cert({
      projectId: process.env.FIREBASE_PROJECT_ID,
      clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
      privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    }),
  })

  db = admin.firestore()
  console.log('[Firebase] Admin SDK initialized')
}

initFirebase()

export { admin, db }
