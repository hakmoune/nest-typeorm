import { Controller, Get, Param, Query } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  // -> http://localhost:3000/1232
  @Get(':id')
  getHello(@Param('id') id: string): string {
    return this.appService.getHello(id);
  }
  // @Get(':id/:action')
  // getHello(@Param() params : { id: string, action: string }): string {
  //   const { id, action } = params;
  //   return this.appService.getHello(id);
  // }

  // -> http://localhost:3000?name=Mahdi&age=35
  @Get()
  getName(@Query('name') name: string, @Query('age') age: string): string {
    return this.appService.getName(name, age);
  }
  // @Get()
  // getName(@Query() query : { name: string, age: string }) : string {
  //   const { name, age } = query;
  //   return this.appService.getName(name, age);
  // }
}

// 1h 37
