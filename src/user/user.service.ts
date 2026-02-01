import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { userDto } from './dto/create-user.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './Schemas/user.schema';
import * as bcrypt from 'bcrypt'
import { Response } from 'express';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class UserService {
    constructor(@InjectModel(User.name) private userModel:Model<User>,
        private readonly jwtService:JwtService,
    ) {}


   async getAllUser(){
        return this.userModel.find().select('-password')
    }

    async addUser(userDto:userDto)
    {
        const existingUser = await this.userModel.findOne({
            gmail:userDto.gmail
        });

        if(existingUser){
            throw new ConflictException('user Already exist');
        }

        const hashedPassword = await bcrypt.hash(userDto.password,10)

        const user = new this.userModel({
            ...userDto,
            password:hashedPassword,
        });

        await user.save()

        return {
            message:'user registered successfully'
        }
    }

    async login(gmail:string, password:string, res:Response)
    {

        const user = await this.userModel.findOne({gmail});


        if(!user)
        {
            throw new UnauthorizedException('User not found');
        }

        const isMatch = await bcrypt.compare(password, user.password)

        if(!isMatch)
        {
            throw new UnauthorizedException('Invalid Credentials');
        }

        const payload = {
            sub: user._id,
            gmail:user.gmail,
        }

        const token = this.jwtService.sign(payload)

        res.cookie('access_token', token,{
            httpOnly: true,
            sameSite: 'strict',
            secure:false, //true in production
            maxAge: 60 * 60 * 1000,
        });

        return{
            message:"login successfully"
        }
    }
    
}
