import User from '#models/user'
import { HttpContext } from '@adonisjs/core/http'
import { loginValidator, registerValidator } from '#validators/auth'

export default class AuthController {
  async register({ request, response }: HttpContext) {
    try {
      const data = await request.validateUsing(registerValidator)
      
      const existingUser = await User.findBy('email', data.email)
      if (existingUser) {
        return response.status(400).json({
          message: 'Email already exists',
        })
      }

      const user = await User.create(data)
      const token = await User.accessTokens.create(user)

      return response.status(201).json({
        message: 'User registered successfully',
        user: {
          id: user.id,
          fullName: user.fullName,
          email: user.email,
          avatar: user.avatar,
        },
        token: token.value!.release(),
      })
    } catch (error) {
      return response.status(400).json({
        message: 'Validation failed',
        errors: error.messages || error.message,
      })
    }
  }

  async login({ request, response }: HttpContext) {
    try {
      const { email, password } = await request.validateUsing(loginValidator)

      const user = await User.verifyCredentials(email, password)
      const token = await User.accessTokens.create(user)

      return response.json({
        message: 'Login successful',
        user: {
          id: user.id,
          fullName: user.fullName,
          email: user.email,
          avatar: user.avatar,
        },
        token: token.value!.release(),
      })
    } catch (error) {
      return response.status(401).json({
        message: 'Invalid credentials',
      })
    }
  }

  async logout({ auth, response }: HttpContext) {
    const user = auth.getUserOrFail()
    await User.accessTokens.delete(user, user.currentAccessToken.identifier)

    return response.json({
      message: 'Logout successful',
    })
  }

  async me({ auth, response }: HttpContext) {
    const user = auth.getUserOrFail()

    return response.json({
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        avatar: user.avatar,
      },
    })
  }

  async googleRedirect({ ally }: HttpContext) {
    return ally.use('google').redirect()
  }

async googleCallback({ ally, response }: HttpContext) {
  try {
    const google = ally.use('google')

    // Error checks (must hai)
    if (google.accessDenied()) {
      return response.status(401).json({ message: 'Access denied' })
    }
    if (google.stateMisMatch()) {
      return response.status(401).json({ message: 'State mismatch' })
    }
    if (google.hasError()) {
      return response.status(401).json({ message: google.getError() })
    }

    const googleUser = await google.user()

    // Fix: googleId column se find karo
    let user = await User.findBy('googleId', googleUser.id)  // google_id → googleId

    if (!user) {
user = await User.create({
  email: googleUser.email,
  fullName: googleUser.name,      // ← fullName
  googleId: googleUser.id,        // ← googleId
  avatar: googleUser.avatarUrl,
})
    } else {
      // Existing user ho to bhi update kar sakte ho avatar/name
 user.fullName = googleUser.name
user.googleId = googleUser.id
user.avatar = googleUser.avatarUrl
await user.save()
    }

    const token = await User.accessTokens.create(user)

    return response.redirect(
      `http://localhost:5173/auth/callback?token=${token.value!.release()}`
    )
  } catch (error) {
    console.error(error)
    return response.status(500).json({
      message: 'Google authentication failed',
    })
  }
}
}
