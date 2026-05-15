import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import * as mongoose from 'mongoose';
import { HydratedDocument } from 'mongoose';

export type DepositSnapshotDocument = HydratedDocument<DepositSnapshot>;

@Schema({
  collection: 'deposit_snapshots', // Main collection for snapshots
  timestamps: true, // Automatically manage `createdAt` and `updatedAt`
})
export class DepositSnapshot {
  @Prop({ required: true, index: true })
  depositId: string; // Original SQL ID

  @Prop({ required: true })
  currencyId: string; // Ensure deposits are grouped by currency

  @Prop({ required: true, type: mongoose.Schema.Types.Decimal128 })
  amount: mongoose.Types.Decimal128;

  @Prop({ required: true, type: mongoose.Schema.Types.Decimal128 })
  fee: mongoose.Types.Decimal128;

  @Prop({ required: true })
  memberId: string;

  @Prop({ required: true, index: true })
  aasmState: string;

  @Prop()
  txid?: string;

  @Prop({ required: true, index: true })
  createdAt: Date;

  @Prop({ required: true, index: true })
  updatedAt: Date;

  @Prop({ required: true, index: true }) // Index for time-based queries
  snapshotAt: Date;
}

export const DepositSnapshotSchema =
  SchemaFactory.createForClass(DepositSnapshot);

// Add compound indexes for optimized queries
DepositSnapshotSchema.index({ memberId: 1, currencyId: 1, snapshotAt: -1 }); // Compound index for Member-specific and time-based queries
DepositSnapshotSchema.index({ snapshotAt: 1 }); // Index for bulk time-based queries
