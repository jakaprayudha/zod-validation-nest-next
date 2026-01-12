import { Controller, Post, Get, Body, BadRequestException } from '@nestjs/common'
import { UsersService } from './users.service'
import { UserSchema } from './user.schema'

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  create(@Body() body: any) {
    const parsed = UserSchema.safeParse(body)

    if (!parsed.success) {
      throw new BadRequestException(parsed.error.issues)
    }

    return this.usersService.create(parsed.data)
  }

  @Get()
  findAll() {
    return this.usersService.findAll()
  }
}