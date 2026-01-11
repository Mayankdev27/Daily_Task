import type { HttpContext } from '@adonisjs/core/http'
import NoteService from '#services/NoteService'
import admin from '#services/Firebase'
import FcmToken from '#models/fcm_token'
import Note from '#models/note'


export default class NotesController {
  private noteService = new NoteService()

  // ✅ Notification function
  private async sendNotification(message: string) {
    try {
      const fcmTokens = await FcmToken.all()
      const tokens = fcmTokens.map((t) => t.token)

      if (tokens.length === 0) {
        console.log('⚠️ No tokens found')
        return
      }

      await admin.messaging().sendEachForMulticast({
        tokens: tokens,
        notification: {
          title: '📝 Notes App',
          body: message,
        },
        data: {
          message: message,
          timestamp: Date.now().toString()
        },
        webpush: {
          notification: {
            title: '📝 Notes App',
            body: message,
            icon: '/icon.png',
          },
        },
      })

      console.log(`✅ Notification sent to ${tokens.length} devices`)
    } catch (error) {
      console.error('❌ FCM Error:', error)
    }
  }

  async index({ response }: HttpContext) {
    const notes = await this.noteService.getAll()
    return response.ok(notes)
  }

async store({ request, response }: HttpContext) {
  const data = request.only(['title', 'content'])
  const note = await this.noteService.create(data)


  const count = await Note.query().count('* as total')
  const total = count[0].total


  if (total === 1) {
    await this.sendNotification('🎉 First note created! Great start!')
  } else if (total === 5) {
    await this.sendNotification('👏 5 notes! You\'re building a habit!')
  } else if (total === 10) {
    await this.sendNotification('🔥 10 notes milestone reached!')
  } else if (total === 25) {
    await this.sendNotification('⭐ 25 notes! You\'re on fire!')
  } else if (total === 50) {
    await this.sendNotification('💎 50 notes! Amazing achievement!')
  } else if (total === 100) {
    await this.sendNotification('🏆 100 NOTES! You\'re a legend!')
  }


  return response.created({
    message: 'Note created successfully',
    note,
  })
}


async bulkStore({ request, response }: HttpContext) {
  const data = request.body()
  if (!Array.isArray(data)) {
    return response.badRequest({ message: 'Array of notes expected' })
  }

  const notes = await this.noteService.bulkCreate(data)

  // 🎯 Check if milestone crossed
  const count = await Note.query().count('* as total')
  const total = count[0].total
  const previousTotal = total - notes.length

  // Define milestones
  const milestones = [1, 5, 10, 25, 50, 100]


  for (const milestone of milestones) {
    if (previousTotal < milestone && total >= milestone) {
      await this.sendNotification(`🎉 Milestone unlocked: ${milestone} notes!`)
      break // Sirf ek notification
    }
  }

  return response.created({
    message: 'Bulk notes created',
    notes,
  })
}

async destroy({ params, response }: HttpContext) {
  const note = await this.noteService.deleteById(params.id)
  if (!note) return response.notFound({ message: 'Note not found' })

  // ❌ Yaha notification mat bhejo
  // await this.sendNotification('Note deleted successfully 🗑️')

  return response.ok({
    message: 'Note deleted successfully',
  })
}

  async destroyAll({ response }: HttpContext) {
    await this.noteService.deleteAll()

    await this.sendNotification('🗑️ All notes deleted successfully')

    return response.ok({
      message: 'All notes deleted successfully',
    })
  }
}