import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CupsService } from './cups.service';
import { CupsController } from './cups.controller';
import { Cups } from './entities/cups.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Cups])],
  controllers: [CupsController],
  providers: [CupsService],
})
export class CupsModule {}
