import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { PerfumeService } from './perfume.service';
import { perfumeDto } from './perfume.dto';
@Controller('perfumes')
export class PerfumeController {
	constructor(private readonly perfumeService: PerfumeService) {}

	@Post()
	create(@Body() createPerfumeDto: perfumeDto) {
		return this.perfumeService.create(createPerfumeDto as any);
	}

	@Get()
	findAll() {
		return this.perfumeService.findAll();
	}

	@Get(':id')
	findOne(@Param('id') id: number) {
		return this.perfumeService.findOne(id);
	}

	@Put(':id')
	update(@Param('id') id: number, @Body() updatePerfumeDto: perfumeDto) {
		return this.perfumeService.update(id, updatePerfumeDto as any);
	}

	@Delete(':id')
	remove(@Param('id') id: number) {
		return this.perfumeService.remove(id);
	}
}
