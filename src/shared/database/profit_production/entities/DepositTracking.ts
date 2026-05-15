import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('deposit_tracking', { schema: 'profit_production' })
export class DepositTracking {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('bigint', { name: 'deposit_id' })
  depositId: string;

  @Column('bigint', { name: 'member_id' })
  memberId: string;

  @Column('varchar', { name: 'currency_id', length: 10 })
  currencyId: string;

  @Column('decimal', { name: 'amount', precision: 34, scale: 18 })
  amount: string;

  @Column('decimal', { name: 'fee', precision: 34, scale: 18 })
  fee: string;

  @Column('decimal', { name: 'cash', precision: 34, scale: 18 })
  cash: string;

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
