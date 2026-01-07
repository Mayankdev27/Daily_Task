import app from '@adonisjs/core/services/app'
import { cuid } from '@adonisjs/core/helpers'
import File from '#models/file'
import type { MultipartFile } from '@adonisjs/core/bodyparser'

export default class FileUploadService {
  async upload(file: MultipartFile) {
    const fileName = `${cuid()}.${file.extname}`

    const savedFile = await File.create({
      original_name: file.clientName,
      mime_type: `${file.type}/${file.extname}`,
      file_name: fileName,
      size: file.size,
    })

    await file.move(app.makePath('uploads'), {
      name: fileName,
    })

    return savedFile
  }
}
