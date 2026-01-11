import type { HttpContext } from '@adonisjs/core/http'
import PdfService from '#services/PdfService'
import admin from '#services/Firebase'
import FcmToken from '#models/fcm_token'

export default class PdfsController {
  private pdfService = new PdfService()

  // ✅ Notification function
  private async sendNotification(message: string) {
    try {
      const fcmTokens = await FcmToken.all()
      const tokens = fcmTokens.map((t) => t.token)

      if (tokens.length === 0) return

      await admin.messaging().sendEachForMulticast({
        tokens: tokens,
        notification: {
          title: '📝 Notes App',
          body: message,
        },
        webpush: {
          notification: {
            title: '📝 Notes App',
            body: message,
            icon: '/icon.png',
          },
        },
      })
    } catch (error) {
      console.error('❌ FCM Error:', error)
    }
  }

  async downloadAll({ response }: HttpContext) {
    const filePath = await this.pdfService.generateAllNotesPdf()

    // ✅ Notification send karo
    await this.sendNotification('📘 PDF generated successfully')

    return response.download(filePath)
  }
}