import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { toLower, toNumber } from 'lodash';
import { PeatioService } from 'src/shared/services/peatio.service';
import { TradeTracking } from 'src/shared/database/profit_production/entities/TradeTracking';
import { TradeWallet } from 'src/shared/database/profit_production/entities/TradeWallet';
import { ProfitWithdrawService } from './withdraw.service';

@Injectable()
export class ProfitTradeService {
  constructor(
    @InjectRepository(TradeTracking, 'profitConnection')
    private tradeTrackingRepository: Repository<TradeTracking>,
    @InjectRepository(TradeWallet, 'profitConnection')
    private tradeWalletRepository: Repository<TradeWallet>,
    private peatioService: PeatioService,
    private profitWithdrawService: ProfitWithdrawService,
  ) {}

  async withdraw(props: {
    member_id: number;
    currency_id: string;
    amount: number;
  }) {
    const currencyAccount = await this.tradeWalletRepository.findOne({
      where: { currencyId: props.currency_id },
    });

    if (toNumber(props.amount) <= 0) {
      throw new BadRequestException('amount is invalid');
    }

    if (toNumber(props.amount) > toNumber(currencyAccount.remaining)) {
      throw new BadRequestException('amount > remaining');
    }

    await this.peatioService.plusBalance(
      props.member_id,
      props.currency_id,
      toNumber(props.amount),
    );

    await this.tradeWalletRepository.increment(
      { currencyId: toLower(props.currency_id) },
      'remaining',
      -toNumber(props.amount),
    );

    await this.tradeWalletRepository.increment(
      { currencyId: toLower(props.currency_id) },
      'spent',
      toNumber(props.amount),
    );

    return this.profitWithdrawService.saveWithdrawHistory({
      member_id: props.member_id,
      currency_id: props.currency_id,
      amount: props.amount,
      type: 'trade',
    });
  }

  async getAccounts() {
    return await this.tradeWalletRepository.find();
  }
}
