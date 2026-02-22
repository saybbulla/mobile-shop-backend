import { Body, Controller,Get,Post,Put,Param,Delete, BadRequestException } from '@nestjs/common';
import { AccessoriesService } from './laptop.service';
import { accessoriesDto } from './laptop.dto';
@Controller('laptop')
export class AccessoriesController {
    constructor(private accessoriesService: AccessoriesService) {}
@Post()
addlaptop(@Body() laptop: accessoriesDto) {
    return this.accessoriesService.addlaptop(laptop as any);
}

@Get()
getAllAccessories() {
    return this.accessoriesService.getAlllaptop();
}

@Put(':id')
updateAccessory(@Body() accessory: accessoriesDto, @Param('id') id: number) {
    return this.accessoriesService.updatelaptop(id, accessory as any);
}

@Delete(':id')
deleteAccessory(@Param('id') id: number) {
    return this.accessoriesService.deletelaptop(id);
}
}
