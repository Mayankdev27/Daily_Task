import type { HttpContext } from '@adonisjs/core/http'
import ExcelService from '#services/ExcelService'

export default class ExcelController {
  private excelService = new ExcelService()

  async exportUsers({ response }: HttpContext) {
    const buffer = await this.excelService.exportNotes()

    response.header(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    )
    response.header('Content-Disposition', 'attachment; filename=notes.xlsx')

    return response.send(buffer)
  }
}
