import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { toLower } from 'lodash';
import { WithdrawHistory } from 'src/shared/database/profit_production/entities/WithdrawHistory';
import { validate } from 'class-validator';

@Injectable()
export class ProfitWithdrawService {
  constructor(
    @InjectRepository(WithdrawHistory, 'profitConnection')
    private withdrawHistoryRepository: Repository<WithdrawHistory>,
  ) {}

  async saveWithdrawHistory(props: {
    member_id: number;
    currency_id: string;
    amount: number;
    type: 'trade' | 'deposit';
  }) {
    const withdrawHistory = new WithdrawHistory();
    withdrawHistory.memberId = props.member_id.toString();
    withdrawHistory.currencyId = toLower(props.currency_id);
    withdrawHistory.amount = props.amount.toString();
    withdrawHistory.type = toLower(props.type);
    withdrawHistory.createdAt = new Date();
    withdrawHistory.updatedAt = new Date();

    const errors = await validate(withdrawHistory);
    if (errors.length > 0) {
      throw new BadRequestException('generate_wallet is failed');
    }

    return await this.withdrawHistoryRepository.save({ ...withdrawHistory });
  }
}
