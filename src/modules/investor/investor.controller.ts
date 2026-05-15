import {
  Controller,
  Get,
  Inject,
  Req,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Request } from 'express';
import { ApiTags } from '@nestjs/swagger';
import { Cache } from 'cache-manager';
import {
  INVESTOR_TRADE_WALLET_CACHE_KEY,
  PEATIO_ICONS_CURRENCIES,
} from '../../shared/constants/cacheKey';
import { PeatioService } from '../../shared/services/peatio.service';
import { InvestorService } from './investor.service';
import { Investors } from '../../shared/database/profit_production/entities/Investors';
import { get, toNumber } from 'lodash';
import { InvestorTradeWalletService } from './investor-trade-tracking.service';
import NP from 'number-precision';
import { InvestorTradeWallet } from 'src/shared/database/profit_production/entities/InvestorTradeWallet';
import { getTTLSeconds } from 'src/shared/utils/getTTL';
import { InvestorWithdrawHistory } from 'src/shared/database/profit_production/entities/InvestorWithdrawHistory';
import { InvestorWithdrawHistoryService } from './investor-withdraw-history.service';
import dayjs from 'dayjs';
NP.enableBoundaryChecking(false);

const CACHE_SECONDS = getTTLSeconds(0.5); // 30 minutes

@ApiTags('User Investor API')
@Controller('user/profit/investor')
export class InvestorController {
  constructor(
    // WARNING
    //   cache-manager version 4 uses seconds for TTL (Time-To-Live). The current version of cache-manager (v5) has switched to using milliseconds instead. NestJS doesn't convert the value, and simply forwards the ttl you provide to the library. In other words:
    //   If using cache-manager v4, provide ttl in seconds
    //   If using cache-manager v5, provide ttl in milliseconds
    //   Documentation is referring to seconds, since NestJS was released targeting version 4 of cache-manager.
    @Inject(CACHE_MANAGER)
    private cacheManager: Cache,
    private readonly peatioService: PeatioService,
    private readonly investorService: InvestorService,
    private readonly investorTradeWalletService: InvestorTradeWalletService,
    private readonly investorWithdrawHistorytService: InvestorWithdrawHistoryService,
  ) {}

  @Get()
  async checkInvestor(@Req() req: Request) {
    const uid = get(req, 'session.uid', '');
    const memberId = await this.peatioService.getMemberIdByUid(uid);
    const isInvestor: boolean = await this.investorService.isInvestor(memberId);

    const output = {
      uid,
      isInvestor,
    };

    return {
      data: output,
      time: new Date(),
      status: 200,
    };
  }

  @Get('wallet')
  async getProceeds(@Req() req: Request) {
    const uid = get(req, 'session.uid', '');
    const memberId = await this.peatioService.getMemberIdByUid(uid);
    const investor: Investors = await this.investorService.getInvestor(
      memberId,
    );

    if (!investor) {
      throw new HttpException('You are not investor', HttpStatus.BAD_REQUEST);
    }

    const { rate } = investor;

    // get investor-trade-wallet from cache
    let investorTradeWallets: InvestorTradeWallet[] =
      await this.cacheManager.get(INVESTOR_TRADE_WALLET_CACHE_KEY);
    let cached = true;

    if (!investorTradeWallets) {
      investorTradeWallets =
        await this.investorTradeWalletService.getInvestorTradeWallet();
      // save to cache
      await this.cacheManager.set(
        INVESTOR_TRADE_WALLET_CACHE_KEY,
        investorTradeWallets,
        CACHE_SECONDS,
      );
      cached = false;
    }

    let currencies = await this.cacheManager.get(PEATIO_ICONS_CURRENCIES);

    if (!currencies) {
      const dbCurrencies = await this.peatioService.getIconCurrencies();
      const currenciesObj = dbCurrencies.reduce(
        (obj, currency) => ({ ...obj, [currency.id]: currency }),
        {},
      );
      await this.cacheManager.set(
        PEATIO_ICONS_CURRENCIES,
        currenciesObj,
        24 * 3600,
      );
      currencies = dbCurrencies;
    }

    const output = {
      data: investorTradeWallets.map((tradeWallet) => ({
        currencyId: tradeWallet.currencyId,
        total: toNumber(tradeWallet.total).toFixed(4),
        rate: `${(toNumber(rate) * 100).toFixed(2)} %`,
        cash: NP.times(tradeWallet.total, rate).toFixed(4),
        iconUrl: currencies[tradeWallet.currencyId]?.iconUrl,
      })),
      cached: cached,
    };

    return output;
  }

  @Get('history')
  async getHistory(@Req() req: Request) {
    const uid = get(req, 'session.uid', '');
    const memberId = await this.peatioService.getMemberIdByUid(uid);
    const investor: Investors = await this.investorService.getInvestor(
      memberId,
    );

    if (!investor) {
      throw new HttpException('You are not investor', HttpStatus.BAD_REQUEST);
    }

    const cacheKey = `${INVESTOR_TRADE_WALLET_CACHE_KEY}-${uid}`;

    // get investor-trade-wallet from cache
    let history: InvestorWithdrawHistory[] = await this.cacheManager.get(
      cacheKey,
    );
    let cached = true;

    if (!history) {
      history =
        await this.investorWithdrawHistorytService.getInvestorWithdrawHistory(
          toNumber(memberId),
        );
      // save to cache
      await this.cacheManager.set(cacheKey, history, CACHE_SECONDS);
      cached = false;
    }

    let currencies = await this.cacheManager.get(PEATIO_ICONS_CURRENCIES);

    if (!currencies) {
      const dbCurrencies = await this.peatioService.getIconCurrencies();
      const currenciesObj = dbCurrencies.reduce(
        (obj, currency) => ({ ...obj, [currency.id]: currency }),
        {},
      );
      await this.cacheManager.set(
        PEATIO_ICONS_CURRENCIES,
        currenciesObj,
        24 * 3600, // cache 1 day
      );
      currencies = dbCurrencies;
    }

    const output = {
      data: history.map((record) => ({
        currencyId: record.currencyId,
        amount: `+ ${toNumber(record.amount).toFixed(4)}`,
        iconUrl: currencies[record.currencyId]?.iconUrl,
        createdAt: dayjs(record.createdAt).format('YYYY-MM-DD HH:mm:ss'),
      })),
      cached: cached,
    };

    return output;
  }
}
