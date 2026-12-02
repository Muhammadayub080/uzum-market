import { Injectable } from '@nestjs/common';
import { User } from './user.entity';

/** Foydalanuvchilar xotirada (in-memory) saqlanadi */
@Injectable()
export class UsersService {
  private users: User[] = [];
  private nextId = 1;

  findByEmail(email: string): User | undefined {
    return this.users.find((u) => u.email === email.toLowerCase());
  }

  findById(id: number): User | undefined {
    return this.users.find((u) => u.id === id);
  }

  create(data: Pick<User, 'fullName' | 'email' | 'password'>): User {
    const user: User = {
      id: this.nextId++,
      fullName: data.fullName,
      email: data.email.toLowerCase(),
      password: data.password,
      createdAt: new Date(),
    };
    this.users.push(user);
    return user;
  }
}
