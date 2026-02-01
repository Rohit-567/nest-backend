import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './Schemas/user.schema';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from 'src/guards/auth/jwt.strategy';

@Module({
  imports:[
    MongooseModule.forFeature([
      {name:User.name , schema:UserSchema}
    ]),
    JwtModule.register({
      secret:process.env.JWT_SECRET || 'JWT_SECRET',
      signOptions:{expiresIn:'1d'},
    }),
  ],
  providers: [UserService,JwtStrategy],
  controllers: [UserController],
  exports:[UserService],
})
export class UserModule {}
