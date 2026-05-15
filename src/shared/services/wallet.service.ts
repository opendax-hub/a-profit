import { Inject, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { PEATIO_ALL_CHILD_CURRENCIES } from '../constants/cacheKey';
import { ChildCurrencies } from '../database/wallet_production/entities/ChildCurrencies';

@Injectable()
export class WalletService {
  constructor(
    @Inject(CACHE_MANAGER)
    private cacheManager: Cache,
    @InjectRepository(ChildCurrencies, 'walletConnection')
    private readonly childCurrenciesRepository: Repository<ChildCurrencies>,
  ) {}

  async getAllChildCurrencies() {
    const cachedChildCurrencies: ChildCurrencies[] = await this.cacheManager.get(PEATIO_ALL_CHILD_CURRENCIES);

    if (cachedChildCurrencies) {
      return cachedChildCurrencies;
    }

    const childCurrencies = await this.childCurrenciesRepository.find();

    await this.cacheManager.set(PEATIO_ALL_CHILD_CURRENCIES, childCurrencies, 24 * 3600);

    return childCurrencies;
  }
}
