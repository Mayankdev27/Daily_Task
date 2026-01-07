import Note from '#models/note'

export default class NoteService {
  async getAll() {
    return await Note.all()
  }

  async create(data: { title: string; content: string }) {
    return await Note.create(data)
  }

  async bulkCreate(data: any[]) {
    return await Note.createMany(data)
  }
}
