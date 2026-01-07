import PDFDocument from 'pdfkit'
import fs from 'fs'
import path from 'path'
import Note from '#models/note'

export default class PdfService {
  async generateAllNotesPdf() {
    const notes = await Note.all()

    const pdfDir = path.join(process.cwd(), 'storage/pdfs')
    if (!fs.existsSync(pdfDir)) {
      fs.mkdirSync(pdfDir, { recursive: true })
    }

    const filePath = path.join(pdfDir, 'all-notes.pdf')

    const doc = new PDFDocument({ margin: 40 })
    const stream = fs.createWriteStream(filePath)

    doc.pipe(stream)

    doc.fontSize(24).text('All Notes', { align: 'center' })
    doc.moveDown(2)

    notes.forEach((note, index) => {
      doc.fontSize(18).text(`${index + 1}. ${note.title}`, { underline: true })
      doc.moveDown(0.5)
      doc.fontSize(13).text(note.content)
      doc.moveDown(1.5)
      doc.moveTo(40, doc.y).lineTo(550, doc.y).stroke()
      doc.moveDown()
    })

    doc.end()

    await new Promise((resolve) => stream.on('finish', resolve))

    return filePath
  }
}
