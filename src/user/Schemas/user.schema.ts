import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema({timestamps:true})
export class User extends Document{

    @Prop({required: true})
    firstName:string;

    @Prop({required:true})
    lastName:string;

    @Prop({required:true})
    age:number;

    mobileNumber:number;

    @Prop({required:true, unique:true})
    gmail:string;

    @Prop({required:true})
    password:string;
}


export const UserSchema = SchemaFactory.createForClass(User);

