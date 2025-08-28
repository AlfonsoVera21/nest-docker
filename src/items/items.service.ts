import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Item } from './items.entity';

@Injectable()
export class ItemsService {
  constructor(
    @InjectRepository(Item)
    private itemsRepository: Repository<Item>,
  ) {}

  async findAllItems(): Promise<Item[]> {
    return this.itemsRepository.find({
      where: { isActive: true },
    });
  }

  async findOneItem(id: number): Promise<Item | null> {
    return this.itemsRepository.findOneBy({ id });
  }

  async createItem(item: Partial<Item>): Promise<Item> {
    const newItem = this.itemsRepository.create(item);
    return this.itemsRepository.save(newItem);
  }

  async updateItem(id: number, item: Partial<Item>): Promise<Item> {
    const updateResult = await this.itemsRepository.update(id, item);

    if (updateResult.affected === 0)
      throw new NotFoundException('Item not found');
    const updatedItem = await this.itemsRepository.findOneBy({ id });
    if (!updatedItem)
      throw new NotFoundException(`Item con ID ${id} no encontrado `);

    return updatedItem;
  }

  async removeItem(id: number): Promise<void> {
    const items = await this.itemsRepository.findOneBy({ id });
    if (!items) throw new NotFoundException(`Item con ID ${id} no encontrado`);
    items.isActive = false;
    await this.itemsRepository.save(items);
  }
}
