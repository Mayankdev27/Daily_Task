
import Note from '#models/note'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class NoteSeeder extends BaseSeeder {
  async run() {
    await Note.createMany([
      {
        title: 'First Note',
        content: 'This is a dummy note for testing.',
      },
      {
        title: 'Second Note',
        content: 'Seeder generated content.',
      },
      {
        title: 'Third Note',
        content: 'AdonisJS services + controllers example.',
      },
    ])
  }
}
