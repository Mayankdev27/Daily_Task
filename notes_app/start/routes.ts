
import ExcelsController from '#controllers/excels_controller'
import FcmController from '#controllers/fcms_controller'
import NotesController from '#controllers/notes_controller'
import PdfsController from '#controllers/pdfs_controller'
import UploadsController from '#controllers/uploads_controller'
import app from '@adonisjs/core/services/app'
import router from '@adonisjs/core/services/router'

router.get('/',({response}:HttpContext)=>{
  response.json({
    message:"Hello World"
  })
})

router.get('/uploads/*', async ({ request, response }) => {
  const filePath = request.url().replace('/uploads/', '')
  return response.download(app.makePath('uploads', filePath))
})
router.post('/uploads',[UploadsController,'store'])
router.get('/notes',[NotesController,'index'])
router.post('/notes',[NotesController,'store'])
router.post('/notes/bulk',[NotesController,'bulkStore'])
router.get('/notes/export-excel',[ExcelsController,'exportUsers'])
router.get('/notes/pdf', [PdfsController,'downloadAll'])
router.delete('/notes/:id',[NotesController,'destroy'])
router.delete('/notes/',[NotesController,'destroyAll'])
router.post('/save-token',[FcmController,'save'])
