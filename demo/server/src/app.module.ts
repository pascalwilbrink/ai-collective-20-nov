import { Module } from '@nestjs/common';
import { DatabaseService } from './db.service';
import { LaptopModule } from './laptop/laptop.module';

@Module({
  imports: [
    LaptopModule
  ],
  controllers: [],
  providers: [
    DatabaseService
  ],
})
export class AppModule {}
