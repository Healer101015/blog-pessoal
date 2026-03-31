import { Injectable } from '@nestjs/common';

@Injectable()
export class UsuarioService {
    create(usuario: any) {
        throw new Error('Method not implemented.');
    }
    findAll() {

        return "Lista de usuários"
    }

}