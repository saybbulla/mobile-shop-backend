import { Controller,Post,Body,Get,Put,Delete,Param } from '@nestjs/common';
import { DroneService } from './drone.service';
import { droneDto } from './drone.dto';
@Controller('drones')
export class DroneController {
    constructor(private droneservice:DroneService){}
@Post()
adddrone(@Body() data:droneDto){
    return this.droneservice.createdrone(data as any)
}

@Get()
getalldrones(){
    return this.droneservice.getalldrone()
}

@Put(':id')
updatedrone(@Body() data: droneDto, @Param('id') id: number) {
    return this.droneservice.updatedrone(id, data as any);
}

@Delete(':id')
deletedrone(@Param('id') id: number) {
    return this.droneservice.deletedrone(id);
}




}
