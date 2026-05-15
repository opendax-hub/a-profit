import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import * as mongoose from "mongoose";
import { HydratedDocument } from "mongoose";

export type WithdrawSnapshotDocument = HydratedDocument<WithdrawSnapshot>;

@Schema({
  collection: "withdraw_snapshots", // Main collection for snapshots
  timestamps: true, // Automatically manage `createdAt` and `updatedAt`
})
export class WithdrawSnapshot {
  @Prop({ required: true, index: true })
  withdrawId: number;

  @Prop({ required: true, index: true })
  memberId: number;

  @Prop({ type: String, default: null })
  beneficiaryId?: string;

  @Prop({ type: String, required: true })
  currencyId: string;

  @Prop({ required: true, type: mongoose.Schema.Types.Decimal128 })
  amount: number;

  @Prop({ required: true, type: mongoose.Schema.Types.Decimal128 })
  fee: number;

  @Prop({ type: String, default: null })
  txid?: string;

  @Prop({ type: String, required: true })
  aasmState: string;

  @Prop({ type: Number, default: null })
  blockNumber?: number;

  @Prop({ type: Number, required: true })
  sum: number;

  @Prop({ type: String, required: true })
  type: string;

  @Prop({ type: Number, default: null })
  transferType?: number;

  @Prop({ type: String, required: true })
  tid: string;

  @Prop({ type: String, required: true })
  rid: string;

  @Prop({ type: String, default: null })
  note?: string;

  @Prop({ type: Object, default: null })
  metadata?: Record<string, any>;

  @Prop({ type: Object, default: null })
  error?: Record<string, any>;

  @Prop({ type: Date, required: true })
  createdAt: Date;

  @Prop({ type: Date, required: true })
  updatedAt: Date;

  @Prop({ type: Date, default: null })
  snapshotAt?: Date;
}

export const WithdrawSnapshotSchema = SchemaFactory.createForClass(WithdrawSnapshot);

// Add compound indexes for optimized queries
WithdrawSnapshotSchema.index({ memberId: 1, currencyId: 1, snapshotAt: -1 }); // Compound index for Member-specific and time-based queries
WithdrawSnapshotSchema.index({ snapshotAt: 1 }); // Index for bulk time-based queries
