import { Controller, Get, ParseFloatPipe, Query } from "@nestjs/common";
import { LaptopsService } from "./laptop.service";
import { QueryLaptopsDto } from "./laptop.search-request";

@Controller('/laptops')
export class LaptopController {

    constructor(
        private readonly laptopService: LaptopsService
    ) { }

    @Get()
    async getLaptops(
        @Query() query: QueryLaptopsDto
    ) {
        return this.laptopService.search(query);
    }
}