import { Injectable, NotFoundException } from '@nestjs/common';
import { Book } from './book.entity';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService {
  private books: Book[] = [];
  private idCounter = 1;

  findAll(): Book[] {
    return this.books;
  }

  findOne(id: number): Book {
    const book = this.books.find((book) => book.id === id);
    if (!book) throw new NotFoundException('Book not found');
    return book;
  }

  create(dto: CreateBookDto): Book {
    const book: Book = {
      id: this.idCounter++,
      title: dto.title,
      author: dto.author,
      isbn: dto.isbn,
    };
    this.books.push(book);
    return book;
  }

  update(id: number, dto: UpdateBookDto): Book {
    const book = this.findOne(id);
    if (dto.title !== undefined) book.title = dto.title;
    if (dto.author !== undefined) book.author = dto.author;
    return book;
  }

  remove(id: number): Book {
    const index = this.books.findIndex((book) => book.id === id);
    if (index === -1) throw new NotFoundException('Book not found');
    const [removedBook] = this.books.splice(index, 1);
    return removedBook;
  }
}
