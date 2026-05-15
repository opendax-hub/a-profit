import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('trade_tracking', { schema: 'profit_production' })
export class TradeTracking {
  @PrimaryGeneratedColumn({ type: 'bigint', name: 'id' })
  id: string;

  @Column('bigint', { name: 'trade_id' })
  tradeId: string;

  @Column('varchar', { name: 'member_id', length: 45 })
  memberId: string;

  @Column('varchar', { name: 'type', length: 10 })
  type: string;

  @Column('bigint', { name: 'order_id' })
  orderId: string;

  @Column('varchar', { name: 'currency_id', length: 10 })
  currencyId: string;

  @Column('decimal', { name: 'value', precision: 34, scale: 18 })
  value: string;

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

  @Column('tinyint', { name: 'isChecked', default: () => "'0'" })
  isChecked: number;
}
