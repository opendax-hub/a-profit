import {
  BadRequestException,
  Injectable,
  NestMiddleware,
  UnprocessableEntityException,
} from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';
import _get from 'lodash/get';
import { TotpService } from '../services/otp.service';
import { isOtpGoogleAuth } from '../utils/otp';

@Injectable()
export class OtpMiddleware implements NestMiddleware {
  constructor(private readonly totpService: TotpService) {}

  async use(req: Request, _res: Response, next: NextFunction) {
    const otp = req.body.otp as string;

    if (!otp) {
      throw new BadRequestException('missing_otp_code');
    }

    if (!isOtpGoogleAuth(otp)) {
      throw new UnprocessableEntityException('invalid_otp');
    }

    const uid = _get(req, 'session.uid', false);

    if (!uid) {
      throw new UnprocessableEntityException('missing_uid');
    }

    const totp = await this.totpService.getTotp(uid);

    if (!totp || totp?.data?.code !== otp) {
      throw new UnprocessableEntityException('invalid_otp');
    }

    next();
  }
}
