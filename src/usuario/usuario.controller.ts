import { Controller, Get } from '@nestjs/common';
import { UsuarioService } from './usuario.service';

@Controller('/usuario')
export class UsuarioController {

    constructor(private service: UsuarioService) { }



    @Get()
    findAll() {
        return this.service.findAll()

    }

}