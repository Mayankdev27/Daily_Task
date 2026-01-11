import type { HttpContext } from '@adonisjs/core/http'
import FileUploadService from '#services/FileUploadService'
import admin from '#services/Firebase'
import FcmToken from '#models/fcm_token'

export default class UploadsController {
  private uploadService = new FileUploadService()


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

  async store({ request, response }: HttpContext) {
    const file = request.file('my_file', {
      size: '2mb',
      extnames: ['jpg', 'png', 'jpeg', 'pdf'],
    })

    if (!file) {
      return response.badRequest('No file found')
    }

    const savedFile = await this.uploadService.upload(file)

    await this.sendNotification(`📁 File uploaded: ${file.clientName}`)

    return {
      message: 'File uploaded successfully',
      file: savedFile,
      fileName: savedFile.file_name, 
      fileUrl: `/uploads/${savedFile.file_name}`
        }
  }
}