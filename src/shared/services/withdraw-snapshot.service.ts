import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { toNumber } from 'lodash';
import {
  WithdrawSnapshot,
  WithdrawSnapshotDocument,
} from '../database/mongodb/withdraw-snapshot.schema';

@Injectable()
export class WithdrawSnapshotsService {
  private readonly logger = new Logger(WithdrawSnapshotsService.name);

  constructor(
    @InjectModel(WithdrawSnapshot.name)
    private readonly withdrawSnapshotModel: Model<WithdrawSnapshotDocument>,
  ) {}

  async getSucceedWithdrawStats() {
    return this.withdrawSnapshotModel.aggregate([
      {
        $match: {
          aasmState: 'succeed',
        },
      },
      {
        $sort: { amount: 1 },
      },
      {
        $group: {
          _id: '$currencyId',
          currencyId: { $first: '$currencyId' },
          totalWithdrawAmount: { $sum: { $toDouble: '$amount' } },
          totalWithdrawFee: { $sum: { $toDouble: '$fee' } },
          count: { $sum: 1 },
          avgWithdrawAmount: { $avg: { $toDouble: '$amount' } },
          firstWithdraw: { $min: '$createdAt' },
          lastWithdraw: { $max: '$createdAt' },
          minWithdrawAmount: { $min: { $toDouble: '$amount' } },
          minWithdraw: {
            $first: {
              withdrawId: '$withdrawId',
              amount: { $toDouble: '$amount' },
            },
          },
          maxWithdrawAmount: { $max: { $toDouble: '$amount' } },
          maxWithdraw: {
            $first: {
              withdrawId: '$withdrawId',
              amount: { $toDouble: '$amount' },
            },
          },
        },
      },
      {
        $sort: { totalWithdrawAmount: -1 },
      },

      // {
      //   $project: {
      //     _id: 0,
      //     currencyId: 1,
      //     totalWithdrawAmount: 1,
      //     totalWithdrawFee: 1,
      //     count: 1,
      //     avgWithdrawAmount: 1,
      //     firstWithdraw: 1,
      //     lastWithdraw: 1,
      //     minWithdrawAmount: 1,
      //     minWithdraw: 1,
      //     maxWithdrawAmount: 1,
      //     maxWithdraw: 1,
      //   },
      // },
    ]);
  }
}
