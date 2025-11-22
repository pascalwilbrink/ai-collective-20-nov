import { Module } from "@nestjs/common";
import { LaptopController } from "./laptop.controller";
import { LaptopsService } from "./laptop.service";
import { DatabaseService } from "../db.service";

@Module({
    controllers: [
        LaptopController
    ],
    providers: [
        LaptopsService,
        DatabaseService
    ]
})
export class LaptopModule { }