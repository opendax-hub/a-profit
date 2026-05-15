import {
  Controller,
  Res,
  Get,
  HttpStatus,
  Post,
  Body,
  HttpException,
  Param,
} from '@nestjs/common';
import { Response } from 'express';
import { ApiTags } from '@nestjs/swagger';
import { ProfitInvestorService } from '../services/investor.service';
import { CreateInvestorDto } from '../dto/create-investor.dto';
import { PeatioService } from 'src/shared/services/peatio.service';
import { toNumber } from 'lodash';

@ApiTags('[ADMIN] investor API')
@Controller('admin/profit/investor')
export class ProfitInvestorController {
  constructor(
    private readonly profitInvestorService: ProfitInvestorService,
    private readonly peatioService: PeatioService,
  ) {}

  @Get('list')
  async getInvestors(@Res() res: Response) {
    const investors = await this.profitInvestorService.getInvestors();
    return res.status(HttpStatus.OK).json(investors);
  }

  @Post('create-investor')
  async createInvestor(@Res() res: Response, @Body() body: CreateInvestorDto) {
    try {
      const { uid = '', rate = 0 } = body;

      // if (!uid) throw new HttpException({ error: 'Invalid UID' }, HttpStatus.BAD_REQUEST);
      // if (!rate) throw new HttpException({ error: 'Invalid UID' }, HttpStatus.BAD_REQUEST);
      const hasInvestor = await this.profitInvestorService.hasInvestorByUID(
        uid,
      );

      if (hasInvestor)
        throw new HttpException(
          { error: `Had UID: ${uid} as exist investor.` },
          HttpStatus.BAD_REQUEST,
        );

      const { id: memberId } = await this.peatioService.getMemberByUid(uid);
      const investor = await this.profitInvestorService.createInvestor(
        uid,
        toNumber(memberId),
        toNumber(rate),
      );

      return res.status(HttpStatus.OK).json(investor);
    } catch (error) {
      throw new HttpException({ error: error }, HttpStatus.BAD_REQUEST);
    }
  }

  @Get('delete-investor/:id')
  async deleteInvestor(@Res() res: Response, @Param('id') id: string) {
    const hasInvestor = await this.profitInvestorService.hasInvestorByID(id);

    if (!hasInvestor)
      throw new HttpException(
        { error: `We couldn't find Investor as ID: ${id}.` },
        HttpStatus.BAD_REQUEST,
      );

    return this.profitInvestorService.deleteInvestor(toNumber(id));
  }
}
