import type { HttpContext } from '@adonisjs/core/http'
import ExcelService from '#services/ExcelService'
import admin from '#services/Firebase'
import FcmToken from '#models/fcm_token'

export default class ExcelController {
  private excelService = new ExcelService()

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

  async exportUsers({ response }: HttpContext) {
    const buffer = await this.excelService.exportNotes()

    // ✅ Notification send karo
    await this.sendNotification('📊 Excel file generated successfully')

    response.header(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    )
    response.header('Content-Disposition', 'attachment; filename=notes.xlsx')

    return response.send(buffer)
  }
}