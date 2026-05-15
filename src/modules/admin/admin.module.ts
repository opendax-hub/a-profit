import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Accounts } from 'src/shared/database/peatio_production/entities/Accounts';
import { Currencies } from 'src/shared/database/peatio_production/entities/Currencies';
import { Members } from 'src/shared/database/peatio_production/entities/Members';
import { AuthMiddleware } from 'src/shared/middlewares/auth.middleware';
import { PeatioService } from 'src/shared/services/peatio.service';
import { ProfitDepositController } from './controllers/deposit.controller';
import { ProfitDepositService } from './services/deposit.service';
// import { FirebaseModule } from 'src/firebase.module';
import { DepositTracking } from 'src/shared/database/profit_production/entities/DepositTracking';
import { DepositWallet } from 'src/shared/database/profit_production/entities/DepositWallet';
import { ProfitTradeController } from './controllers/trade.controller';
import { ProfitTradeService } from './services/trade.service';
import { TradeTracking } from 'src/shared/database/profit_production/entities/TradeTracking';
import { TradeWallet } from 'src/shared/database/profit_production/entities/TradeWallet';
import { WithdrawHistory } from 'src/shared/database/profit_production/entities/WithdrawHistory';
import { ProfitWithdrawService } from './services/withdraw.service';
import { ProfitHistoryController } from './controllers/history.controller';
import { ProfitHistoryService } from './services/history.service';
import { ProfitInvestorController } from './controllers/investor.controller';
import { ProfitInvestorService } from './services/investor.service';
import { Investors } from 'src/shared/database/profit_production/entities/Investors';
import { MongooseModule } from '@nestjs/mongoose';
import {
  DepositSnapshot,
  DepositSnapshotSchema,
} from '../../shared/database/mongodb/deposit-snapshot.schema';
import { DepositSnapshotsService } from '../../shared/services/deposit-snapshot.service';
import { WithdrawSnapshotsService } from 'src/shared/services/withdraw-snapshot.service';
import {
  WithdrawSnapshot,
  WithdrawSnapshotSchema,
} from 'src/shared/database/mongodb/withdraw-snapshot.schema';
import { ChildCurrencies } from 'src/shared/database/wallet_production/entities/ChildCurrencies';
import { WalletService } from 'src/shared/services/wallet.service';
import { ProfitStatsController } from './controllers/stats.controller';
import {
  CrawlLogSnapshot,
  CrawlLogSnapshotSchema,
} from 'src/shared/database/mongodb/crawl-log-snapshot.schema';
import { CrawLogSnapshotService } from 'src/shared/services/crawl-log-snapshot.service';

@Module({
  imports: [
    // FirebaseModule,
    TypeOrmModule.forFeature(
      [
        DepositTracking,
        DepositWallet,
        TradeTracking,
        TradeWallet,
        WithdrawHistory,
        Investors,
      ],
      'profitConnection',
    ),
    TypeOrmModule.forFeature(
      [Members, Accounts, Currencies],
      'peatioConnection',
    ),
    TypeOrmModule.forFeature([ChildCurrencies], 'walletConnection'),
    MongooseModule.forFeature([
      { name: CrawlLogSnapshot.name, schema: CrawlLogSnapshotSchema },
      { name: DepositSnapshot.name, schema: DepositSnapshotSchema },
      { name: WithdrawSnapshot.name, schema: WithdrawSnapshotSchema },
    ]),
  ],
  controllers: [
    ProfitDepositController,
    ProfitTradeController,
    ProfitHistoryController,
    ProfitInvestorController,
    ProfitStatsController,
  ],
  providers: [
    ProfitDepositService,
    ProfitTradeService,
    PeatioService,
    ProfitWithdrawService,
    ProfitHistoryService,
    ProfitInvestorService,
    DepositSnapshotsService,
    WithdrawSnapshotsService,
    WalletService,
    CrawLogSnapshotService,
  ],
})
export class AdminModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes({
      path: 'user/admin/create',
      method: RequestMethod.POST,
    });
    consumer.apply(AuthMiddleware).forRoutes({
      path: 'admin/admin/*',
      method: RequestMethod.ALL,
    });
  }
}
