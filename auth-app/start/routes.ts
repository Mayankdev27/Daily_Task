import router from '@adonisjs/core/services/router'
import { middleware } from '#start/kernel'

const AuthController = () => import('#controllers/auth_controller')

router.get('/auth/google', [AuthController, 'googleRedirect'])
router.get('/auth/google/callback', [AuthController, 'googleCallback'])

router
  .group(() => {
    router.post('/register', [AuthController, 'register'])
    router.post('/login', [AuthController, 'login'])

    router
      .group(() => {
        router.get('/me', [AuthController, 'me'])
        router.post('/logout', [AuthController, 'logout'])
      })
      .use(middleware.auth())
  })
  .prefix('/api')
