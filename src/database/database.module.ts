import { Module } from '@nestjs/common';
import { DatabaseService } from './database.service';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { connection } from 'mongoose';

@Module({
  imports:[
    ConfigModule,
    MongooseModule.forRootAsync({
      inject:[ConfigService],
      useFactory: async (config:ConfigService)=>({
       uri:config.get<string>('MONGO_URI'),
      }),
    }),
  ],
  providers: [DatabaseService]
})
export class DatabaseModule {}
