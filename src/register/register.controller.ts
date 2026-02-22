import { Controller ,Post,Body} from '@nestjs/common';
import { RegisterDto } from './register.dto';
import { RegisterService } from './register.service';

@Controller('register')
export class RegisterController {

    constructor(private registerService: RegisterService) {}

@Post()
register(@Body() registerDto: RegisterDto) {
    return this.registerService.register(registerDto as any);
}
}
