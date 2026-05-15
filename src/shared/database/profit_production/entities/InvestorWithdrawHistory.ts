import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('investor_withdraw_history', { schema: 'profit_production' })
export class InvestorWithdrawHistory {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('varchar', { name: 'type', nullable: true, length: 10 })
  type: string | null;

  @Column('varchar', { name: 'member_id', length: 20 })
  memberId: string;

  @Column('varchar', { name: 'currency_id', length: 10 })
  currencyId: string;

  @Column('decimal', { name: 'amount', precision: 38, scale: 14 })
  amount: string;

  @Column('datetime', {
    name: 'created_at',
    default: () => 'CURRENT_TIMESTAMP',
  })
  createdAt: Date;

  @Column('datetime', {
    name: 'updated_at',
    default: () => 'CURRENT_TIMESTAMP',
  })
  updatedAt: Date;
}
