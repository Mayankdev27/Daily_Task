// import type { HttpContext } from '@adonisjs/core/http'

import Note from "#models/note";

export default class NotesController {
    async index({response}:HttpContext){
        const notes = await Note.all();
        return response.ok(notes)
    }
    async store({response,request}:HttpContext){
        const data = request.only(['title','content'])
        const note = await Note.create(data)
        return response.created({
            message:"Noted created successfully",
            note
        })
    }
 async bulkStore({ request, response }: HttpContext) {
  const data = request.body()

  if (!Array.isArray(data)) {
    return response.badRequest({
      message: 'Array of notes expected'
    })
  }

  const notes = await Note.createMany(data)

  return response.created({
    message: 'Bulk notes created',
    notes
  })
}


}