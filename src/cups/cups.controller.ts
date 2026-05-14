import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { CupsService } from './cups.service';
import { CreateCupsDto, UpdateCupsDto } from './dto/cups.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

@Controller('cups')
@UseGuards(JwtAuthGuard, RolesGuard)
export class CupsController {
  constructor(private readonly cupsService: CupsService) {}

  @Post()
  @Roles(UserRole.ADMIN)
  create(@Body() createCupsDto: CreateCupsDto) {
    return this.cupsService.create(createCupsDto);
  }

  @Get()
  findAll() {
    return this.cupsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.cupsService.findOne(+id);
  }

  @Patch(':id')
  @Roles(UserRole.ADMIN)
  update(@Param('id') id: string, @Body() updateCupsDto: UpdateCupsDto) {
    return this.cupsService.update(+id, updateCupsDto);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN)
  remove(@Param('id') id: string) {
    return this.cupsService.remove(+id);
  }
}
