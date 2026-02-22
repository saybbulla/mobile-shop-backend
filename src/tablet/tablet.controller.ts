import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { TabletService } from './tablet.service';
import { TabletDto } from './tablet.dto';

@Controller('tablets')
export class TabletController {
	constructor(private readonly tabletService: TabletService) {}

	@Post()
	create(@Body() createDto: TabletDto) {
		return this.tabletService.create(createDto as any);
	}

	@Get()
	findAll() {
		return this.tabletService.findAll();
	}

	@Get(':id')
	findOne(@Param('id') id: number) {
		return this.tabletService.findOne(id);
	}

	@Put(':id')
	update(@Param('id') id: number, @Body() updateDto: TabletDto) {
		return this.tabletService.update(id, updateDto as any);
	}

	@Delete(':id')
	remove(@Param('id') id: number) {
		return this.tabletService.remove(id);
	}
}
