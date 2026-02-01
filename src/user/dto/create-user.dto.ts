import { IsEmail, IsInt, IsString, MinLength } from "class-validator";

export class userDto{
    @IsString()
    firstName: string;
    @IsString()
    lastName: string;
    @IsInt()
    age:number;
    @IsEmail()
    gmail:string;
    @IsInt()
    mobileNumber:number;
    @MinLength(6)
    password:string
}