/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import NotesController from '#controllers/notes_controller'
import router from '@adonisjs/core/services/router'

router.get('/',({response}:HttpContext)=>{
  response.json({
    message:"Hello World"
  })
})
router.get('/notes',[NotesController,'index'])
router.post('/notes',[NotesController,'store'])
router.post('/notes/bulk',[NotesController,'bulkStore'])
