import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { WithdrawHistory } from 'src/shared/database/profit_production/entities/WithdrawHistory';

@Injectable()
export class ProfitHistoryService {
  constructor(
    @InjectRepository(WithdrawHistory, 'profitConnection')
    private depositWalletRepository: Repository<WithdrawHistory>,
  ) {}

  async getHistory() {
    return await this.depositWalletRepository.find({
      order: {
        createdAt: 'DESC',
      },
    });
  }
}
