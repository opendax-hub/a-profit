import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Investors } from '../../shared/database/profit_production/entities/Investors';

@Injectable()
export class InvestorService {
  constructor(
    @InjectRepository(Investors, 'profitConnection')
    private readonly investorsRepository: Repository<Investors>,
  ) {}

  async isInvestor(memberId: number): Promise<boolean> {
    const counted = await this.investorsRepository.count({
      where: { memberId: memberId },
    });

    return counted > 0;
  }

  async getInvestor(memberId: number) {
    return await this.investorsRepository.findOne({
      where: { memberId: memberId },
    });
  }
}
