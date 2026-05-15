import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class WithdrawDto {
  @ApiProperty({ type: String, example: '' })
  @IsNotEmpty()
  uid: string;

  @ApiProperty({ type: String, example: '1' })
  @IsNotEmpty()
  currency_id: string;

  @ApiProperty({ type: String, example: 'Potter Huynh' })
  @IsNotEmpty()
  amount: string;
}
