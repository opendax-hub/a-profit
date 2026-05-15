import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("fk_member_id", ["memberId"], {})
@Entity("transfer_tracking", { schema: "wallet_production" })
export class TransferTracking {
  @PrimaryGeneratedColumn({ type: "bigint", name: "id" })
  id: string;

  @Column("bigint", { name: "withdraw_id", nullable: true })
  withdrawId: string | null;

  @Column("varchar", { name: "currency_id", length: 255 })
  currencyId: string;

  @Column("bigint", { name: "member_id" })
  memberId: string;

  @Column("decimal", { name: "amount", precision: 34, scale: 18 })
  amount: string;

  @Column("varchar", { name: "status", nullable: true, length: 45 })
  status: string | null;

  @Column("varchar", { name: "parent_currency", length: 255 })
  parentCurrency: string;

  @Column("varchar", { name: "child_currency", length: 255 })
  childCurrency: string;

  @Column("decimal", { name: "parent_balance", precision: 34, scale: 18 })
  parentBalance: string;

  @Column("decimal", { name: "new_parent_balance", precision: 34, scale: 18 })
  newParentBalance: string;

  @Column("decimal", { name: "child_balance", precision: 34, scale: 18 })
  childBalance: string;

  @Column("decimal", { name: "new_child_balance", precision: 34, scale: 18 })
  newChildBalance: string;

  @Column("datetime", { name: "completed_at" })
  completedAt: Date;

  @Column("decimal", { name: "fee", precision: 34, scale: 18 })
  fee: string;
}
