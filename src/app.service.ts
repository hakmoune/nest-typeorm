import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(id: string): string {
    return `Hello World! Your ID is ${id}`;
  }

  getName(name: string, age: string): string {
    return `Hello ${name}, you are ${age} years old!`;
  }
}