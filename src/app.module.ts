import { Logger, Module } from '@nestjs/common';
import { CacheModule } from '@nestjs/cache-manager';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { Accounts } from './shared/database/peatio_production/entities/Accounts';
import { Members } from './shared/database/peatio_production/entities/Members';
import { Currencies } from './shared/database/peatio_production/entities/Currencies';
import { InvestorModule } from './modules/investor/investor.module';
import { Investors } from './shared/database/profit_production/entities/Investors';
import { InvestorTradeWallet } from './shared/database/profit_production/entities/InvestorTradeWallet';
import { AdminModule } from './modules/admin/admin.module';
import { ChildCurrencies } from './shared/database/wallet_production/entities/ChildCurrencies';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    CacheModule.register({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DATABASE_HOST,
      port: Number(process.env.DATABASE_PORT) || 3306,
      username: process.env.DATABASE_USER,
      password: process.env.DATABASE_PASS,
      synchronize: false,
      database: 'profit_production',
      name: 'profitConnection',
      entities: [Investors, InvestorTradeWallet],
      autoLoadEntities: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DATABASE_HOST,
      port: Number(process.env.DATABASE_PORT) || 3306,
      username: process.env.DATABASE_USER,
      password: process.env.DATABASE_PASS,
      synchronize: false,
      database: 'peatio_production',
      name: 'peatioConnection',
      entities: [Members, Accounts, Currencies],
      autoLoadEntities: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DATABASE_HOST,
      port: Number(process.env.DATABASE_PORT) || 3306,
      username: process.env.DATABASE_USER,
      password: process.env.DATABASE_PASS,
      synchronize: false,
      database: 'wallet_production',
      name: 'walletConnection',
      entities: [ChildCurrencies],
      autoLoadEntities: true,
    }),
    MongooseModule.forRoot(process.env.MONGO_URI),
    InvestorModule,
    AdminModule,
  ],
  controllers: [],
  providers: [Logger],
})
export class AppModule {}
