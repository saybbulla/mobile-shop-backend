import { Controller, Post,Body } from '@nestjs/common';
import { LoginDto } from './login.dto';
import { LoginService } from './login.service';
import { AdminGuard } from 'src/auth/guards/admin.guard';

@Controller('login')
export class LoginController {
    constructor(private loginService: LoginService) {}

@Post()
login(@Body() loginDto: LoginDto) {
    return this.loginService.login(loginDto as any);
}
}
