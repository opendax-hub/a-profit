import {
  Controller,
  Body,
  Req,
  HttpException,
  Res,
  Get,
  HttpStatus,
  Query,
  Post,
  Param,
  BadRequestException,
} from '@nestjs/common';
import { ProfitDepositService } from '../services/deposit.service';
import { PeatioService } from 'src/shared/services/peatio.service';
import { Request, Response } from 'express';
import { ApiTags } from '@nestjs/swagger';
import { toLower, toNumber, toUpper } from 'lodash';
import { WithdrawDto } from '../dto/withdraw.dto';

function getRandomColor() {
  const r = Math.floor(Math.random() * 256); // random value between 0 and 255 for red
  const g = Math.floor(Math.random() * 256); // random value between 0 and 255 for green
  const b = Math.floor(Math.random() * 256); // random value between 0 and 255 for blue
  return `rgb(${r}, ${g}, ${b})`; // return a string in the format "rgb(r, g, b)"
}

@ApiTags('[ADMIN] deposit API')
@Controller('admin/profit/deposit')
export class ProfitDepositController {
  constructor(
    private readonly profitDepositService: ProfitDepositService,
    private readonly peatioService: PeatioService,
  ) {}

  @Get('charts')
  async getChartsData(
    @Req() req: Request,
    @Res() res: Response,
    @Query('date') date: number,
  ) {
    try {
      const result = await this.profitDepositService.getCharts({
        date: date,
      });

      const dates = [
        ...new Set(
          result.map((res) => {
            return new Date(res?.date).toLocaleDateString('en-GB');
          }),
        ),
      ];

      const list = [...new Set(result.map((r) => r.currency_id))];

      const newList = list.map((currency_id) => {
        const data = dates.map((date) => {
          const obj = result.find(
            (r) =>
              r.currency_id === currency_id &&
              new Date(r.date).toLocaleDateString('en-GB') === date,
          );

          return obj ? obj?.total_cash : 0;
        });
        const color = getRandomColor();
        return {
          label: toUpper(currency_id),
          data: data,
          borderColor: color,
          backgroundColor: color,
        };
      });

      return res.status(HttpStatus.OK).json({
        labels: dates,
        datasets: newList,
      });
    } catch (error) {
      throw new HttpException({ error: error }, 400);
    }
  }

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

    await this.profitDepositService.withdraw({
      member_id: toNumber(member_id),
      amount: toNumber(amount),
      currency_id: toLower(currency_id),
    });
  }

  @Get('accounts')
  async getAccounts(@Res() res: Response) {
    const accounts = await this.profitDepositService.getAccounts();

    return res.status(HttpStatus.OK).json(accounts);
  }

  @Get('user/:uid')
  async getUser(@Res() res: Response, @Param('uid') uid: string) {
    const user = await this.peatioService.getMemberByUid(uid);

    return res.status(HttpStatus.OK).json(user);
  }
}
