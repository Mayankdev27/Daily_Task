import type { HttpContext } from '@adonisjs/core/http'
import app from '@adonisjs/core/services/app'
import { cuid } from '@adonisjs/core/helpers'
import File from '#models/file'
import fs from 'node:fs/promises'

export default class UploadsController {
  // Upload (CREATE)
  async store({ request, response }: HttpContext) {
    try {
      const files = request.files('my_files', {
        size: '10mb',
        extnames: ['jpg', 'png', 'gif', 'pdf', 'doc', 'docx', 'txt', 'zip']
      })

      if (!files || files.length === 0) {
        return response.badRequest({ error: 'No file uploaded' })
      }

      const uploaded = []

      for (let file of files) {
        if (!file.isValid) {
          return response.badRequest({ error: file.errors[0].message })
        }

        const uniqueName = `${cuid()}.${file.extname}`
        await file.move(app.makePath('uploads'), { name: uniqueName })

        const dbFile = await File.create({
          original_name: file.clientName,
          file_name: uniqueName,
          mime_type: `${file.type}/${file.subtype}`,
          size: file.size!,
        })

        uploaded.push(dbFile)
      }

      return response.ok({ 
        message: 'Files uploaded successfully', 
        files: uploaded 
      })
    } catch (error) {
      console.error('Upload error:', error)
      return response.internalServerError({ 
        error: 'Upload failed. Please try again.' 
      })
    }
  }

  // List all files (READ)
  async index({ response }: HttpContext) {
    try {
      const files = await File.query().orderBy('created_at', 'desc')
      return response.ok({ files })
    } catch (error) {
      console.error('Fetch error:', error)
      return response.internalServerError({ error: 'Failed to fetch files' })
    }
  }

  // Delete file (DELETE)
  async destroy({ params, response }: HttpContext) {
    try {
      const file = await File.findOrFail(params.id)
      const filePath = app.makePath('uploads', file.file_name)
      
      try {
        await fs.unlink(filePath)
      } catch (err) {
        console.warn('File not found on disk:', filePath)
      }

      await file.delete()

      return response.ok({ message: 'File deleted successfully' })
    } catch (error) {
      console.error('Delete error:', error)
      return response.internalServerError({ error: 'Failed to delete file' })
    }
  }
}