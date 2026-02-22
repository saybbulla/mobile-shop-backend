import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { MonitorService } from './monitor.service';
import { MonitorDto } from './monitor.dto';

@Controller('monitors')
export class MonitorController {
  constructor(private readonly monitorService: MonitorService) {}

  @Post()
  create(@Body() createMonitorDto: MonitorDto) {
    return this.monitorService.create(createMonitorDto as any);
  }

  @Get()
  findAll() {
    return this.monitorService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.monitorService.findOne(id);
  }

  @Put(':id')
  update(
    @Param('id') id: number,
    @Body() updateMonitorDto: MonitorDto,
  ) {
    return this.monitorService.update(id, updateMonitorDto as any);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.monitorService.remove(id);
  }
}
