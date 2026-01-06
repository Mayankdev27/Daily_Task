import router from '@adonisjs/core/services/router'
import app from '@adonisjs/core/services/app'

const UploadsController = () => import('#controllers/uploads_controller')

// API Routes
router.post('/upload', [UploadsController, 'store'])
router.get('/files', [UploadsController, 'index'])
router.delete('/files/:id', [UploadsController, 'destroy'])

// Static files serve karne ke liye
router.get('/uploads/:filename', async ({ params, response }) => {
  const filePath = app.makePath('uploads', params.filename)
  return response.download(filePath)
})