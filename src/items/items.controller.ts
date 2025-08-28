import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Res,
} from '@nestjs/common';
import { ItemsService } from './items.service';
import { Item } from './items.entity';
import { Response } from 'express';

@Controller('items')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @Get()
  getAllItems() {
    return this.itemsService.findAllItems();
  }

  @Get(':id')
  getOneItem(@Param('id', ParseIntPipe) id: number) {
    return this.itemsService.findOneItem(id);
  }

  @Post()
  async createItem(@Body() item: Partial<Item>, @Res() res: Response) {
    const createdItem = await this.itemsService.createItem(item);
    return res.status(201).json({
      success: true,
      message: 'Item registrado correctamente',
      item: createdItem,
    });
  }

  @Put(':id')
  updateItem(
    @Param('id', ParseIntPipe) id: number,
    @Body() item: Partial<Item>,
  ) {
    return this.itemsService.updateItem(id, item);
  }

  @Delete(':id')
  removeItem(@Param('id', ParseIntPipe) id: number) {
    return this.itemsService.removeItem(id);
  }
}
