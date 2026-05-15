import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InvestorWithdrawHistory } from 'src/shared/database/profit_production/entities/InvestorWithdrawHistory';
import { toString } from 'lodash';

@Injectable()
export class InvestorWithdrawHistoryService {
  constructor(
    @InjectRepository(InvestorWithdrawHistory, 'profitConnection')
    private investorWithdrawHistory: Repository<InvestorWithdrawHistory>,
  ) {}

  async getInvestorWithdrawHistory(memberId: number) {
    return await this.investorWithdrawHistory.find({
      where: {
        memberId: toString(memberId),
      },
      order: {
        createdAt: 'DESC',
      },
      select: ['currencyId', 'amount', 'createdAt'],
    });
  }
}
