import { Body, Controller, Get, Post, UseGuards, Res} from '@nestjs/common';
import { UserService } from './user.service';
import { userDto } from './dto/create-user.dto';
import { AuthGuard } from 'src/guards/auth/auth.guard';
import type { Response } from 'express';

@Controller('user')
export class UserController {
    constructor(private readonly userService:UserService){}

    @UseGuards(AuthGuard)
    @Get()
    getAllUsers(){
        return this.userService.getAllUser();
    }

    @Post('signup')
    addUser(@Body() userDto:userDto){
        return this.userService.addUser(userDto);
    }

    @Post('login')
    login(
        @Body() body:{gmail:string; password:string},
        @Res({passthrough:true}) res:Response
    ){
        return this.userService.login(body.gmail, body.password, res);
    }
}
