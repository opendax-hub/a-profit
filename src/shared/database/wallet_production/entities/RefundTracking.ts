import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("fk_withdraw_id", ["withdrawId"], {})
@Entity("refund_tracking", { schema: "wallet_production" })
export class RefundTracking {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id" })
  id: string;

  @Column("bigint", { name: "withdraw_id" })
  withdrawId: string;

  @Column("bigint", { name: "member_id" })
  memberId: string;

  @Column("varchar", { name: "refunded_currency", length: 10 })
  refundedCurrency: string;

  @Column("decimal", { name: "refunded_amount", precision: 38, scale: 14 })
  refundedAmount: string;

  @Column("datetime", { name: "refund_at", nullable: true })
  refundAt: Date | null;
}
