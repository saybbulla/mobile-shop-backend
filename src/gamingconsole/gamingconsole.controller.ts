import { Controller,Post,Get,Put,Delete,Body,Param } from '@nestjs/common';
import { GamingconsoleService } from './gamingconsole.service';
import { GamingConsoleDto } from './gamingconsole.dto';

@Controller('gamingconsole')
export class GamingconsoleController {

    constructor(private gamingConsole:GamingconsoleService){}

    @Post()
    addGamingConsole(@Body() data: GamingConsoleDto) {
        return this.gamingConsole.addgamingconsole(data as any);
    }
    
    @Get()
    getAllGamingConsole() {
        return this.gamingConsole.getallgamingconsole();
    }
    
    @Put(':id')
    updateGamingConsole(@Body() data: GamingConsoleDto, @Param('id') id: number) {
        return this.gamingConsole.updategamingconsole(id, data as any);
    }
    
    @Delete(':id')
    deleteGamingConsole(@Param('id') id: number) {
        return this.gamingConsole.deletegamingconsole(id);
    }
}
