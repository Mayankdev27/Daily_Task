import FcmToken from '#models/fcm_token'
import type { HttpContext } from '@adonisjs/core/http'

export default class FcmController {
  async save({ request, response }: HttpContext) {
    const token = request.input('token')
    if (!token) return response.badRequest({ message: 'Token required' })

    await FcmToken.firstOrCreate({ token })
    return response.ok({ message: 'Token saved successfully' })
  }
}
