import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { SmartwatchesService } from './smartwatches.service';
import { SmartwatchDto } from './smartwatches.dto';

@Controller('smartwatches')
export class SmartwatchesController {
	constructor(private readonly smartwatchesService: SmartwatchesService) {}

	@Post()
	create(@Body() createDto: SmartwatchDto) {
		return this.smartwatchesService.create(createDto as any);
	}

	@Get()
	findAll() {
		return this.smartwatchesService.findAll();
	}

	@Get(':id')
	findOne(@Param('id') id: number) {
		return this.smartwatchesService.findOne(id);
	}

	@Put(':id')
	update(@Param('id') id: number, @Body() updateDto: SmartwatchDto) {
		return this.smartwatchesService.update(id, updateDto as any);
	}

	@Delete(':id')
	remove(@Param('id') id: number) {
		return this.smartwatchesService.remove(id);
	}
}
