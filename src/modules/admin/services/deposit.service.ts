import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { toLower, toNumber } from 'lodash';
import { PeatioService } from 'src/shared/services/peatio.service';
import { DepositTracking } from 'src/shared/database/profit_production/entities/DepositTracking';
import { DepositWallet } from 'src/shared/database/profit_production/entities/DepositWallet';
import { ProfitWithdrawService } from './withdraw.service';

@Injectable()
export class ProfitDepositService {
  constructor(
    @InjectRepository(DepositTracking, 'profitConnection')
    private depositTrackingRepository: Repository<DepositTracking>,
    @InjectRepository(DepositWallet, 'profitConnection')
    private depositWalletRepository: Repository<DepositWallet>,
    private peatioService: PeatioService,
    private profitWithdrawService: ProfitWithdrawService,
  ) {}

  async getCharts(props: { date: number }) {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - props?.date);

    // const startDate = new Date();
    // startDate.setMinutes(startDate.getMinutes() - 30);

    const result = await this.depositTrackingRepository
      .createQueryBuilder('fee_tracking')
      .select('fee_tracking.currency_id', 'currency_id')
      .addSelect('DATE(fee_tracking.created_at)', 'date')
      .addSelect('SUM(fee_tracking.cash)', 'total_cash')
      .where('fee_tracking.created_at BETWEEN :startDate AND :endDate', {
        startDate: startDate.toISOString(),
        endDate: new Date().toISOString(),
      })
      .groupBy('fee_tracking.currency_id, DATE(fee_tracking.created_at)')
      .getRawMany();

    return result;
  }

  async withdraw(props: {
    member_id: number;
    currency_id: string;
    amount: number;
  }) {
    const currencyAccount = await this.depositWalletRepository.findOne({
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

    await this.depositWalletRepository.increment(
      { currencyId: toLower(props.currency_id) },
      'remaining',
      -toNumber(props.amount),
    );

    await this.depositWalletRepository.increment(
      { currencyId: toLower(props.currency_id) },
      'spent',
      toNumber(props.amount),
    );

    return this.profitWithdrawService.saveWithdrawHistory({
      member_id: props.member_id,
      currency_id: props.currency_id,
      amount: props.amount,
      type: 'deposit',
    });
  }

  async getAccounts() {
    return await this.depositWalletRepository.find();
  }
}
