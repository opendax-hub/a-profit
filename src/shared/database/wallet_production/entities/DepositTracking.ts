import { Column, Entity } from "typeorm";

@Entity("deposit_tracking", { schema: "wallet_production" })
export class DepositTracking {
  @Column("bigint", { primary: true, name: "deposit_id" })
  depositId: string;

  @Column("int", { name: "member_id" })
  memberId: number;

  @Column("decimal", { name: "amount", precision: 34, scale: 18 })
  amount: string;

  @Column("varchar", { name: "parent_currency", length: 20 })
  parentCurrency: string;

  @Column("varchar", { name: "child_currency", length: 20 })
  childCurrency: string;

  @Column("decimal", { name: "parent_balance", precision: 34, scale: 18 })
  parentBalance: string;

  @Column("decimal", { name: "child_balance", precision: 34, scale: 18 })
  childBalance: string;

  @Column("decimal", { name: "new_parent_balance", precision: 34, scale: 18 })
  newParentBalance: string;

  @Column("decimal", { name: "new_child_balance", precision: 34, scale: 18 })
  newChildBalance: string;

  @Column("varchar", { name: "status", nullable: true, length: 45 })
  status: string | null;

  @Column("datetime", { name: "scan_at" })
  scanAt: Date;
}
