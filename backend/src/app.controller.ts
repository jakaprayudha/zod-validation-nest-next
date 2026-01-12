import { Body, Controller, Post, BadRequestException } from '@nestjs/common'
import { CreateUserSchema } from './schemas/user.schema'

@Controller()
export class AppController {

  @Post('users')
  createUser(@Body() body: unknown) {
    const parsed = CreateUserSchema.safeParse(body)

    if (!parsed.success) {
      throw new BadRequestException(parsed.error.format())
    }

    return {
      status: 'success',
      data: parsed.data,
    }
  }
}