import Exceljs from 'exceljs'
import Note from '#models/note'

export default class ExcelService {
  async exportNotes() {
    const notes = await Note.all()

    const workbook = new Exceljs.Workbook()
    const worksheet = workbook.addWorksheet('Notes')

    worksheet.columns = [
      { header: 'ID', key: 'id', width: 10 },
      { header: 'Title', key: 'title', width: 30 },
      { header: 'Content', key: 'content', width: 40 },
    ]

    notes.forEach((note) => {
      worksheet.addRow({
        id: note.id,
        title: note.title,
        content: note.content,
      })
    })

    worksheet.getRow(1).font = { bold: true }

    return await workbook.xlsx.writeBuffer()
  }
}
