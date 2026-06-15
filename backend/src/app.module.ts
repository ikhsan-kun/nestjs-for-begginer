import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TodosModule } from './todos/todos.module';
import { BooksModule } from './books/book.module';
import { ShoesModule } from './shoes/shoes.module';

@Module({
  imports: [TodosModule, BooksModule, ShoesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
