import { Controller, Res, Get, HttpStatus } from '@nestjs/common';
import { Response } from 'express';
import { ApiTags } from '@nestjs/swagger';
import { ProfitHistoryService } from '../services/history.service';

@ApiTags('[ADMIN] history API')
@Controller('admin/profit/history')
export class ProfitHistoryController {
  constructor(private readonly profitHistoryService: ProfitHistoryService) {}

  @Get('')
  async getHistory(@Res() res: Response) {
    const list = await this.profitHistoryService.getHistory();

    return res.status(HttpStatus.OK).json(list);
  }
}
