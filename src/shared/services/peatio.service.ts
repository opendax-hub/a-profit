import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { validate } from 'class-validator';
import { toInteger, toLower, toNumber, toString, get } from 'lodash';
import { Accounts } from 'src/shared/database/peatio_production/entities/Accounts';
import { Currencies } from 'src/shared/database/peatio_production/entities/Currencies';
import { Members } from 'src/shared/database/peatio_production/entities/Members';
import { Repository } from 'typeorm';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { PEATIO_ALL_CURRENCIES } from '../constants/cacheKey';

@Injectable()
export class PeatioService {
  constructor(
    @Inject(CACHE_MANAGER)
    private cacheManager: Cache,
    @InjectRepository(Members, 'peatioConnection')
    private readonly membersRepository: Repository<Members>,
    @InjectRepository(Accounts, 'peatioConnection')
    private readonly accountsRepository: Repository<Accounts>,
    @InjectRepository(Currencies, 'peatioConnection')
    private readonly currenciesRepository: Repository<Currencies>,
  ) {}

  async getAllCurrencies() {
    const cachedCurrencies: Currencies[] = await this.cacheManager.get(PEATIO_ALL_CURRENCIES);

    if (cachedCurrencies) {
      return cachedCurrencies;
    }

    const currencies = await this.currenciesRepository.find();

    await this.cacheManager.set(PEATIO_ALL_CURRENCIES, currencies, 24 * 3600);

    return currencies;
  }

  async getMemberIdByUid(uid?: string): Promise<number> {
    if (!uid) {
      throw new BadRequestException('uid is invalid');
    }

    const member = await this.membersRepository.findOneBy({ uid: uid });

    if (!get(member, 'id', false)) {
      throw new BadRequestException('member is invalid');
    }

    return toNumber(member.id);
  }

  async getMember(memberId: number) {
    if (!memberId) {
      throw new BadRequestException('memberId is invalid');
    }

    const member = await this.membersRepository.findOneBy({
      id: toString(memberId),
    });

    if (!get(member, 'id', false)) {
      throw new BadRequestException('member is invalid');
    }

    return member.id;
  }

  async getMemberByUid(uid?: string): Promise<Members> {
    if (!uid) {
      throw new BadRequestException('uid is invalid');
    }

    const member = await this.membersRepository.findOne({
      where: { uid: uid },
    });

    if (!get(member, 'id', false)) {
      throw new BadRequestException('member is invalid');
    }

    return member;
  }

  async getBalance(memberId: number, currencyId: string) {
    if (!memberId) {
      throw new BadRequestException('member_id is invalid');
    }

    const wallet = await this.accountsRepository.findOne({
      where: {
        memberId: toString(memberId),
        currencyId: toLower(currencyId),
      },
    });

    if (!wallet) {
      await this.generateWallet(memberId, currencyId);
      return 0;
    }

    return toNumber(wallet.balance);
  }

  async generateWallet(memberId: number, currencyId: string) {
    await this.getMember(memberId);
    await this.getCurrency(currencyId);

    const newWallet = new Accounts();
    newWallet.memberId = toString(memberId);
    newWallet.currencyId = currencyId;
    newWallet.balance = '0';
    newWallet.locked = '0';
    newWallet.createdAt = new Date();
    newWallet.updatedAt = new Date();

    const errors = await validate(newWallet);
    if (errors.length > 0) {
      throw new BadRequestException('generate_wallet is failed');
    }

    return await this.accountsRepository.save({ ...newWallet });
  }

  async getCurrency(currencyId: string) {
    if (!currencyId) {
      throw new BadRequestException('currency is invalid');
    }

    const currency = await this.currenciesRepository.findOne({
      where: { id: toLower(currencyId) },
    });

    if (!currency) {
      throw new BadRequestException('currency is not-found');
    }

    return currency;
  }

  async plusBalance(memberId: number, currencyId: string, amount: number) {
    if (!amount) {
      throw new BadRequestException('amount is invalid');
    }

    await this.getMember(memberId);
    await this.getCurrency(currencyId);
    await this.getBalance(memberId, currencyId);

    await this.accountsRepository.increment(
      { memberId: toString(memberId), currencyId: toLower(currencyId) },
      'balance',
      toInteger(amount),
    );
  }

  async subtractBalance(memberId: number, currencyId: string, amount: number) {
    if (!amount) {
      throw new BadRequestException('amount is invalid');
    }

    await this.getMember(memberId);
    await this.getCurrency(currencyId);
    await this.getBalance(memberId, currencyId);

    await this.accountsRepository.increment(
      { memberId: toString(memberId), currencyId: toLower(currencyId) },
      'balance',
      -toInteger(amount),
    );

    return await this.accountsRepository.update(
      { memberId: toString(memberId), currencyId: toLower(currencyId) },
      {
        updatedAt: new Date(),
      },
    );
  }

  async getIconCurrencies() {
    return await this.currenciesRepository.find({ select: ['id', 'iconUrl'] });
  }
}
