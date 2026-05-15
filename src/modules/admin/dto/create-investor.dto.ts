import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsPositive } from 'class-validator';

export class CreateInvestorDto {
  @ApiProperty({ type: String, example: 'ID123456789' })
  @IsNotEmpty()
  uid: string;

  @ApiProperty({ type: Number, example: 0.2 })
  @IsNotEmpty()
  @IsPositive()
  rate: number;
}
