import type { HttpContext } from '@adonisjs/core/http'
import PdfService from '#services/PdfService'

export default class PdfsController {
  private pdfService = new PdfService()

  async downloadAll({ response }: HttpContext) {
    const filePath = await this.pdfService.generateAllNotesPdf()
    return response.download(filePath)
  }
}
