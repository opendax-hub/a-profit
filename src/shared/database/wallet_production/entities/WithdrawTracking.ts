import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("withdraw_tracking", { schema: "wallet_production" })
export class WithdrawTracking {
  @PrimaryGeneratedColumn({ type: "bigint", name: "tracking_id" })
  trackingId: string;

  @Column("varchar", { name: "currency_id", length: 45 })
  currencyId: string;

  @Column("bigint", { name: "member_id" })
  memberId: string;

  @Column("decimal", { name: "amount", precision: 38, scale: 14 })
  amount: string;

  @Column("varchar", { name: "fee", nullable: true, length: 45 })
  fee: string | null;

  @Column("bigint", { name: "withdraw_id", nullable: true })
  withdrawId: string | null;

  @Column("text", { name: "withdraw_limit", nullable: true })
  withdrawLimit: string | null;

  @Column("text", { name: "transfer", nullable: true })
  transfer: string | null;

  @Column("text", { name: "ethfee", nullable: true })
  ethfee: string | null;

  @Column("text", { name: "peatio_withdraw", nullable: true })
  peatioWithdraw: string | null;

  @Column("text", { name: "other_error", nullable: true })
  otherError: string | null;

  @Column("varchar", { name: "status", nullable: true, length: 45 })
  status: string | null;

  @Column("datetime", {
    name: "created_at",
    nullable: true,
    default: () => "CURRENT_TIMESTAMP",
  })
  createdAt: Date | null;

  @Column("datetime", { name: "updated_at", nullable: true })
  updatedAt: Date | null;
}
