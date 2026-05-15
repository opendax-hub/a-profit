import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Investors } from 'src/shared/database/profit_production/entities/Investors';
import { validate } from 'class-validator';
import { toNumber } from 'lodash';

@Injectable()
export class ProfitInvestorService {
  constructor(
    @InjectRepository(Investors, 'profitConnection')
    private investorsRepository: Repository<Investors>,
  ) {}

  async hasInvestorByUID(uid: string) {
    const countedInvestor = await this.investorsRepository.count({
      where: { uid: uid },
    });
    return countedInvestor > 0;
  }

  async hasInvestorByID(id: string) {
    const countedInvestor = await this.investorsRepository.count({
      where: { id: toNumber(id) },
    });
    return countedInvestor > 0;
  }

  getInvestors() {
    return this.investorsRepository.find();
  }

  async createInvestor(uid: string, memberId: number, rate: number) {
    const investor = new Investors();
    investor.uid = uid;
    investor.memberId = memberId;
    investor.rate = toNumber(rate?.toFixed(2));
    investor.createdAt = new Date();
    investor.updatedAt = new Date();

    const errors = await validate(investor);
    if (errors.length > 0) {
      throw new BadRequestException('create investor is failed');
    }

    return await this.investorsRepository.save(investor);
  }

  deleteInvestor(id: number) {
    return this.investorsRepository.delete({ id: id });
  }
}
