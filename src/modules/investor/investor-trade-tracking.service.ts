import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InvestorTradeWallet } from '../../shared/database/profit_production/entities/InvestorTradeWallet';

@Injectable()
export class InvestorTradeWalletService {
  constructor(
    @InjectRepository(InvestorTradeWallet, 'profitConnection')
    private investorTradeWallet: Repository<InvestorTradeWallet>,
  ) {}

  async getInvestorTradeWallet() {
    return await this.investorTradeWallet.find();
  }
}
