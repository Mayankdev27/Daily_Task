import { DateTime } from 'luxon'
import { BaseModel, column } from '@adonisjs/lucid/orm'

export default class File extends BaseModel {
  @column({ isPrimary: true })  // Yeh already sahi
  declare id: number

  @column()  // Yaha () add karo
  declare original_name: string  // Space remove kiya type se (optional, but clean)

  @column()  // () add
  declare file_name: string

  @column()  // () add
  declare mime_type: string

  @column()  // () add
  declare size: number

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true })
  declare updatedAt: DateTime
}