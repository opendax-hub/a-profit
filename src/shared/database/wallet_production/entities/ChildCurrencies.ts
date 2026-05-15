import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

@Index("fk_parent_id", ["parentId"], {})
@Entity("child_currencies", { schema: "wallet_production" })
export class ChildCurrencies {
  @PrimaryGeneratedColumn({ type: "int", name: "id" })
  id: number;

  @Column("varchar", { name: "child_id", length: 20 })
  childId: string;

  @Column("varchar", { name: "parent_id", length: 20 })
  parentId: string;
}
