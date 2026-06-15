import { Injectable, NotFoundException} from "@nestjs/common";
import { Shoes } from "./shoes.entity";
import { CreateShoesTdo } from "./dto/create-shoes.dto";
import { UpdateShoesTdo } from "./dto/update-shoes.dto";

@Injectable()
export class ShoesService {
    private shoes: Shoes[] = [];
    private nextId = 1;

    findAll() {
        return this.shoes;
    }

    findOne(id: number) {
        const shoe = this.shoes.find((s) => s.id === id);
        if (!shoe) throw new NotFoundException('Shoe not found');
        return shoe;
    }

    create(dto: CreateShoesTdo) {
        const shoe = {
            id: this.nextId++,
            name: dto.name,
            price: dto.price,
        };
        this.shoes.push(shoe);
        return shoe;
    }

    update(id: number, dto: UpdateShoesTdo) {
        const shoe = this.findOne(id);
        if (dto.name !== undefined) shoe.name = dto.name;
        if (dto.price !== undefined) shoe.price = dto.price;
        return shoe;
    }

    remove(id: number) {
        const index = this.shoes.findIndex((s) => s.id === id);
        if (index === -1) throw new NotFoundException('Shoe not found');
        this.shoes.splice(index, 1);
    }
}