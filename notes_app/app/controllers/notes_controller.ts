import type { HttpContext } from '@adonisjs/core/http'
import NoteService from '#services/NoteService'

export default class NotesController {
  private noteService = new NoteService()

  async index({ response }: HttpContext) {
    const notes = await this.noteService.getAll()
    return response.ok(notes)
  }

  async store({ request, response }: HttpContext) {
    const data = request.only(['title', 'content'])
    const note = await this.noteService.create(data)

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

    return response.created({
      message: 'Bulk notes created',
      notes,
    })
  }
}
