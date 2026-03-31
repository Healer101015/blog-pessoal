import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Usuario } from './usuario/entities/usuario.entity';
import { Tema } from './tema/entities/tema.entity';
import { Postagem } from './postagem/entities/postagem.entity';

import { UsuarioModule } from './usuario/usuario.module';
import { TemaModule } from './tema/tema.module';
import { PostagemModule } from './postagem/postagem.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'JOAO@123',
      database: 'db_blogpessoal',
      entities: [Usuario, Tema, Postagem],
      synchronize: true,
    }),
    UsuarioModule,
    TemaModule,
    PostagemModule,
    AuthModule,
  ],
})
export class AppModule { }