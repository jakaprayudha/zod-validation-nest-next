import { Injectable } from '@nestjs/common'
import { UserDto } from './user.schema'

@Injectable()
export class UsersService {
  private users: UserDto[] = []

  create(user: UserDto) {
    this.users.push(user)
    return user
  }

  findAll() {
    return this.users
  }
}