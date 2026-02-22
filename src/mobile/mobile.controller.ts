import { Controller, Post, Body, Get, Put, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { MobileService } from './mobile.service';
import { CreateMobileDto } from './mobile.dto';

@Controller('mobiles')
export class MobileController {

    constructor(private mobileService: MobileService) {}

@Post()
createMobile(@Body() mobile: CreateMobileDto ) {
    console.log(mobile);
    return this.mobileService.createMobile(mobile as any);
}
@Get()
getAllMobiles() {
    return this.mobileService.getAllMobiles();
}
@Put(':id')
updateMobile(@Body() mobile: CreateMobileDto, @Param('id', ParseIntPipe) id: number) {
    return this.mobileService.updateMobile(id, mobile as any);
}

@Delete(':id')
deleteMobile(@Param('id', ParseIntPipe) id: number) {
    return this.mobileService.deleteMobile(id);
}
}
