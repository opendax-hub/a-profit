import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('investors', { schema: 'profit_production' })
export class Investors {
  @PrimaryGeneratedColumn({ type: 'int', name: 'id' })
  id: number;

  @Column('varchar', { name: 'uid', length: 45 })
  uid: string;

  @Column('int', { name: 'member_id' })
  memberId: number;

  @Column('float', { name: 'rate', precision: 12 })
  rate: number;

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

  @Column('tinyint', { name: 'disabled', default: () => "'0'" })
  disabled: number;
}
