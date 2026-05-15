import { Controller, Res, Get, HttpStatus } from '@nestjs/common';
import { PeatioService } from 'src/shared/services/peatio.service';
import { Response } from 'express';
import { ApiTags } from '@nestjs/swagger';
import { DepositSnapshotsService } from '../../../shared/services/deposit-snapshot.service';
import { WithdrawSnapshotsService } from 'src/shared/services/withdraw-snapshot.service';
import { WalletService } from 'src/shared/services/wallet.service';
import { divide, minus, plus } from 'number-precision';
import { toNumber } from 'lodash';
import { CrawLogSnapshotService } from 'src/shared/services/crawl-log-snapshot.service';

@ApiTags('[ADMIN] STATS API')
@Controller('admin/profit/stats')
export class ProfitStatsController {
  constructor(
    private readonly peatioService: PeatioService,
    private readonly depositSnapshotsService: DepositSnapshotsService,
    private readonly withdrawSnapshotService: WithdrawSnapshotsService,
    private readonly crawlLogSnapshotService: CrawLogSnapshotService,
    private readonly walletService: WalletService,
  ) {}

  @Get('deposit-withdraw')
  async getStats(@Res() res: Response) {
    const [
      currencies,
      childCurrencies,
      depositStats,
      withdrawStats,
      depositCrawlLog,
      withdrawCrawlLog,
    ] = await Promise.all([
      this.peatioService.getAllCurrencies(),
      this.walletService.getAllChildCurrencies(),
      this.depositSnapshotsService.getDepositStats(),
      this.withdrawSnapshotService.getSucceedWithdrawStats(),
      this.crawlLogSnapshotService.getCrawLog('deposit'),
      this.crawlLogSnapshotService.getCrawLog('withdraw'),
    ]);

    const result = currencies
      .sort((a, b) => a.position - b.position)
      .map((currency) => {
        const depositStat = depositStats.find(
          (stat) => stat.currencyId === currency.id,
        );
        const withdrawStat = withdrawStats.find(
          (stat) => stat.currencyId === currency.id,
        );
        const childs = childCurrencies.filter(
          (childCurrency) => childCurrency.parentId === currency.id,
        );
        const totalDepositAmount = childs.reduce(
          (acc, child) => {
            const stat = depositStats.find(
              (stat) => stat.currencyId === child.childId,
            );
            return plus(acc, toNumber(stat?.totalDepositAmount ?? 0));
          },
          Number(depositStat?.totalDepositAmount ?? 0),
        );

        const totalWithdrawAmount = childs.reduce((acc, child) => {
          const stat = withdrawStats.find(
            (stat) => stat.currencyId === child.childId,
          );
          return plus(acc, toNumber(stat?.totalWithdrawAmount ?? 0));
        }, Number(withdrawStat?.totalWithdrawAmount ?? 0));

        return {
          currencyId: currency.id,
          name: currency.name,
          depositStat: depositStat && {
            ...depositStat,
            totalDepositAmount,
          },
          withdrawStat: withdrawStat && {
            ...withdrawStat,
            totalWithdrawAmount,
          },

          changeValue: {
            positive:
              minus(
                totalDepositAmount ?? 0,
                totalWithdrawAmount ?? 0,
              ) > 0,
            value: minus(
              totalDepositAmount ?? 0,
              totalWithdrawAmount ?? 0,
            ),
          },
          iconUrl: currency.iconUrl,
        };
      })
      .filter(
        (stat) =>
          !childCurrencies?.some((child) => child.childId === stat.currencyId),
      );
    return res.status(HttpStatus.OK).json({
      stats: result,
      logs: {
        deposit: depositCrawlLog,
        withdraw: withdrawCrawlLog,
      },
    });
  }
}
