import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('/auth')
export class AuthController {

    constructor(private service: AuthService) { }

    @Post('/login')
    login(@Body() user: any) {
        return this.service.login(user);
    }
}