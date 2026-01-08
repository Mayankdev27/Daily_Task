import type { HttpContext } from '@adonisjs/core/http'
import NoteService from '#services/NoteService'
import admin from '#services/Firebase'
import FcmToken from '#models/fcm_token'

export default class NotesController {
  private noteService = new NoteService()
  private async sendNotification(message: string) {
    try {
      const tokens = (await FcmToken.all()).map(t => t.token)
      if (tokens.length === 0) return

      await admin.messaging().sendEachForMulticast({
        tokens,
        notification: {
          title: 'Notes App',
          body: message,
        },
      })
    } catch (error) {
      console.error('FCM Error:', error)
    }
  }

  async index({ response }: HttpContext) {
    const notes = await this.noteService.getAll()
    return response.ok(notes)
  }

  async store({ request, response }: HttpContext) {
    const data = request.only(['title', 'content'])
    const note = await this.noteService.create(data)

    await this.sendNotification('Note created successfully ✅')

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


    await this.sendNotification(`${notes.length} notes added successfully ✅`)

    return response.created({
      message: 'Bulk notes created',
      notes,
    })
  }

  async destroy({ params, response }: HttpContext) {
    const note = await this.noteService.deleteById(params.id)
    if (!note) return response.notFound({ message: 'Note not found' })

    await this.sendNotification('Note deleted successfully 🗑️')

    return response.ok({
      message: 'Note deleted successfully',
    })
  }

  async destroyAll({ response }: HttpContext) {
    await this.noteService.deleteAll()

    // Send notification
    await this.sendNotification('All notes deleted successfully 🗑️')

    return response.ok({
      message: 'All notes deleted successfully',
    })
  }
}
