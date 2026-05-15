import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { InvestorService } from './investor.service';
import { InvestorController } from './investor.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Investors } from '../../shared/database/profit_production/entities/Investors';
import { PeatioService } from '../../shared/services/peatio.service';
import { Members } from '../../shared/database/peatio_production/entities/Members';
import { Accounts } from '../../shared/database/peatio_production/entities/Accounts';
import { Currencies } from '../../shared/database/peatio_production/entities/Currencies';
import { InvestorTradeWallet } from '../../shared/database/profit_production/entities/InvestorTradeWallet';
import { InvestorTradeWalletService } from './investor-trade-tracking.service';
import { InvestorWithdrawHistoryService } from './investor-withdraw-history.service';
import { InvestorWithdrawHistory } from 'src/shared/database/profit_production/entities/InvestorWithdrawHistory';
import { AuthMiddleware } from 'src/shared/middlewares/auth.middleware';

@Module({
  imports: [
    // FirebaseModule,
    TypeOrmModule.forFeature(
      [Investors, InvestorTradeWallet, InvestorWithdrawHistory],
      'profitConnection',
    ),
    TypeOrmModule.forFeature(
      [Members, Accounts, Currencies],
      'peatioConnection',
    ),
  ],
  controllers: [InvestorController],
  providers: [
    InvestorService,
    InvestorTradeWalletService,
    PeatioService,
    InvestorWithdrawHistoryService,
  ],
})
export class InvestorModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(AuthMiddleware).forRoutes({
      path: 'user/profit/*',
      method: RequestMethod.GET,
    });
    consumer.apply(AuthMiddleware).forRoutes({
      path: 'user/profit/*',
      method: RequestMethod.POST,
    });
  }
}
