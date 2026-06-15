import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { ShoesService } from './shoes.service';
import { CreateShoesTdo } from './dto/create-shoes.dto';
import { UpdateShoesTdo } from './dto/update-shoes.dto';

@Controller('shoes')
export class ShoesController {
  constructor(private readonly shoesService: ShoesService) {}

  @Get()
  findAll() {
    return this.shoesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.shoesService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateShoesTdo) {
    return this.shoesService.create(dto);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateShoesTdo) {
    return this.shoesService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.shoesService.remove(id);
  }
}