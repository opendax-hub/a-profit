import {
  Controller,
  Body,
  Res,
  Get,
  HttpStatus,
  Post,
  Param,
  BadRequestException,
} from '@nestjs/common';
import { PeatioService } from 'src/shared/services/peatio.service';
import { Response } from 'express';
import { ApiTags } from '@nestjs/swagger';
import { toLower, toNumber } from 'lodash';
import { WithdrawDto } from '../dto/withdraw.dto';
import { ProfitTradeService } from '../services/trade.service';

@ApiTags('[ADMIN] trade API')
@Controller('admin/profit/trade')
export class ProfitTradeController {
  constructor(
    private readonly profitTradeService: ProfitTradeService,
    private readonly peatioService: PeatioService,
  ) {}

  @Post('withdraw')
  async withdraw(@Body() body: WithdrawDto) {
    const { currency_id, amount, uid } = body;

    if (!uid) {
      throw new BadRequestException('uid is invalid');
    }

    if (!amount) {
      throw new BadRequestException('amount is invalid');
    }

    if (!currency_id) {
      throw new BadRequestException('currency_id is invalid');
    }

    const member_id = await this.peatioService.getMemberIdByUid(uid);

    await this.profitTradeService.withdraw({
      member_id: toNumber(member_id),
      amount: toNumber(amount),
      currency_id: toLower(currency_id),
    });
  }

  @Get('accounts')
  async getAccounts(@Res() res: Response) {
    const accounts = await this.profitTradeService.getAccounts();

    return res.status(HttpStatus.OK).json(accounts);
  }

  @Get('user/:uid')
  async getUser(@Res() res: Response, @Param('uid') uid: string) {
    const user = await this.peatioService.getMemberByUid(uid);

    return res.status(HttpStatus.OK).json(user);
  }
}
