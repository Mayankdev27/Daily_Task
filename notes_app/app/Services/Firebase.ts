import admin from 'firebase-admin'
import env from '#start/env'

const serviceAccount = {
  type: "service_account",
  project_id: env.get('FIREBASE_PROJECT_ID'),
  private_key: env.get('FIREBASE_PRIVATE_KEY').replace(/\\n/g, '\n'),
  client_email: env.get('FIREBASE_CLIENT_EMAIL'),
}

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount as admin.ServiceAccount)
  })
}

export default admin