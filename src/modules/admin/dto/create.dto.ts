import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';

export class CreateListingDto {
  @ApiProperty({ type: String, example: '1' })
  @IsNotEmpty()
  packId: string;

  @ApiProperty({ type: String, example: 'Potter Huynh' })
  @IsNotEmpty()
  name: string;

  @ApiProperty({ type: String, example: 'potter@gmail.com' })
  @IsNotEmpty()
  contact: string;

  @ApiProperty({ type: String, example: 'TTC6252021' })
  telegram_id: string;

  @ApiProperty({ type: String, example: 'Asset Name Example 1' })
  @IsNotEmpty()
  token_name: string;

  @ApiProperty({ type: String })
  token_ticker: string;

  @ApiProperty({ type: String })
  @IsNotEmpty()
  token_type: string;

  @ApiProperty({ type: String })
  token_address: string;

  @ApiProperty({ type: String })
  website: string;

  @ApiProperty({ type: String, example: 'http://explorer0address.com' })
  explorer_address: string;

  @ApiProperty({ type: String, example: 'http://logo.com/url' })
  logo_url: string;

  @ApiProperty({ type: String, example: 'http://coin0gekko.com/url' })
  coin_gekko_url?: string;

  @ApiProperty({ type: String, example: 'http://coin0marketcap.com/url' })
  coin_marketcap_url?: string;

  @ApiProperty({ type: String, example: 'http://twitter.com/url' })
  twitter_url?: string;

  @ApiProperty({ type: String })
  telegram_group?: string;

  @ApiProperty({ type: String })
  discord_channel?: string;

  @ApiProperty({ type: String })
  bitcointalk_post?: string;

  @ApiProperty({ type: String, example: 'https://github.com/potter' })
  github_url?: string;

  @ApiProperty({ type: String, example: 'https://swagger.docs.io' })
  api_endpoint?: string;

  @ApiProperty({ type: String })
  other_listed?: string;

  @ApiProperty({ type: Array, example: [0, 1], required: true })
  @IsNotEmpty()
  selected_markets: string[];

  @ApiProperty({ type: String })
  asset_description?: string;
}
