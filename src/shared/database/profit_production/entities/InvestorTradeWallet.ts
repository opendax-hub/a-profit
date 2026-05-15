import { Column, Entity } from 'typeorm';

@Entity('investor_trade_wallet', { schema: 'profit_production' })
export class InvestorTradeWallet {
  @Column('varchar', { primary: true, name: 'currency_id', length: 10 })
  currencyId: string;

  @Column('decimal', {
    name: 'total',
    precision: 34,
    scale: 18,
    default: () => "'0.000000000000000000'",
  })
  total: string;

  @Column('decimal', {
    name: 'remaining',
    precision: 34,
    scale: 18,
    default: () => "'0.000000000000000000'",
  })
  remaining: string;

  @Column('decimal', {
    name: 'spent',
    precision: 34,
    scale: 18,
    default: () => "'0.000000000000000000'",
  })
  spent: string;

  @Column('datetime', { name: 'created_at' })
  createdAt: Date;

  @Column('datetime', { name: 'updated_at' })
  updatedAt: Date;
}
