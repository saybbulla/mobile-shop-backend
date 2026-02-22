import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { HeadphonesService } from './headphones.service';
import { HeadphonesDto } from './headphones.dto';

@Controller('headphones')
export class HeadphonesController {
  constructor(private readonly headphonesService: HeadphonesService) {}

  @Post()
  create(@Body() createHeadphonesDto: HeadphonesDto) {
    return this.headphonesService.create(createHeadphonesDto as any);
  }

  @Get()
  findAll() {
    return this.headphonesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.headphonesService.findOne(id);
  }

  @Put(':id')
  update(
    @Param('id') id: number,
    @Body() updateHeadphonesDto: HeadphonesDto,
  ) {
    return this.headphonesService.update(id, updateHeadphonesDto as any) ;
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.headphonesService.remove(id);
  }
}
