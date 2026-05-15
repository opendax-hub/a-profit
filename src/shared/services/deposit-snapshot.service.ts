import { Injectable, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  DepositSnapshot,
  DepositSnapshotDocument,
} from '../database/mongodb/deposit-snapshot.schema';

@Injectable()
export class DepositSnapshotsService {
  private readonly logger = new Logger(DepositSnapshotsService.name);

  constructor(
    @InjectModel(DepositSnapshot.name)
    private readonly depositSnapshotModel: Model<DepositSnapshotDocument>,
  ) {}

  /**
   * Retrieves deposit statistics grouped by currencyId.
   *
   * This function calculates the following metrics for each currency:
   * - `totalDepositAmount`: Sum of all deposit amounts.
   * - `totalDepositFee`: Sum of all deposit fees.
   * - `count`: Total number of deposit transactions.
   * - `avgDepositAmount`: Average deposit amount.
   * - `minDepositAmount`: Smallest deposit amount.
   * - `minDeposit`: The deposit ID and amount of the smallest deposit.
   * - `maxDepositAmount`: Largest deposit amount.
   * - `maxDeposit`: The deposit ID and amount of the largest deposit.
   *
   * The results are sorted in descending order by `totalDepositAmount` to prioritize
   * currencies with the highest deposit volume.
   *
   * @returns {Promise<Array>} An array of objects containing deposit statistics for each currency.
   */
  async getDepositStats() {
    return this.depositSnapshotModel.aggregate([
      {
        $sort: { amount: 1 }, // Ensure sorting before grouping for min/max extraction
      },
      {
        $group: {
          _id: '$currencyId',
          currencyId: { $first: '$currencyId' },
          totalDepositAmount: { $sum: { $toDouble: '$amount' } },
          totalDepositFee: { $sum: { $toDouble: '$fee' } },
          count: { $sum: 1 },
          avgDepositAmount: { $avg: { $toDouble: '$amount' } },
          firstDeposit: { $min: '$createdAt' },
          lastDeposit: { $max: '$createdAt' },

          // Store full deposit details for minDepositAmount
          minDepositAmount: { $min: { $toDouble: '$amount' } },
          minDeposit: {
            $first: {
              depositId: '$depositId',
              amount: { $toDouble: '$amount' },
            },
          },

          // Store full deposit details for maxDepositAmount
          maxDepositAmount: { $max: { $toDouble: '$amount' } },
          maxDeposit: {
            $last: {
              depositId: '$depositId',
              amount: { $toDouble: '$amount' },
            },
          },
        },
      },
      {
        $sort: { totalDepositAmount: -1 }, // Sort by highest total amount
      },
    ]);
  }
}
