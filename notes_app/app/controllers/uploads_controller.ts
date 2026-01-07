import type { HttpContext } from '@adonisjs/core/http'
import FileUploadService from '#services/FileUploadService'

export default class UploadsController {
  private uploadService = new FileUploadService()

  async store({ request, response }: HttpContext) {
    const file = request.file('my_file', {
      size: '2mb',
      extnames: ['jpg', 'png', 'jpeg', 'pdf'],
    })

    if (!file) {
      return response.badRequest('No file found')
    }

    const savedFile = await this.uploadService.upload(file)

    return {
      message: 'File uploaded successfully',
      file: savedFile,
    }
  }
}
