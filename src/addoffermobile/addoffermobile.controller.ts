import { Body, Controller,Post,Get } from '@nestjs/common';
import { AddoffermobileService } from './addoffermobile.service';
import { addOfferMobileDto } from './addoffermobile.dto';


@Controller('addoffermobile')

export class AddoffermobileController {

    constructor(private addoffermobiles:AddoffermobileService){}

@Post()
addoffermobile(@Body() data:addOfferMobileDto){
    return this.addoffermobiles.addmobileoffer(data)
}
@Get()
getoffermobile(){
    return this.addoffermobiles.getmobilesoffer()
}
}
