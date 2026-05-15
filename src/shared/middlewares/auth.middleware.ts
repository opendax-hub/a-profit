import {
  ForbiddenException,
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';
import unless, { RequestHandler } from 'express-unless';
import { verify, VerifyOptions } from 'jsonwebtoken';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  private readonly sessionVerifier = function (
    options?: VerifyOptions & {
      complete: true;
    },
  ) {
    // development
    if (process.env.NODE_ENV === 'development') {
      const middleware: RequestHandler = function (req, res, next) {
        try {
          (req as any).session = {
            ...req.session,
            uid: 'ID123456789',
          };
        } catch (error) {
          console.log('Error at development authentication middleware', error);
        }

        next();
        middleware.unless = unless;
      };
      return middleware;
    }
    // production
    const barongJwtPublicKey = Buffer.from(
      process.env.JWT_PRIVATE_KEY.trim(),
      'base64',
    ).toString('utf-8');
    if (!barongJwtPublicKey) {
      throw new UnauthorizedException('Barong JWT Public key should be set');
    }

    const verificationOptions: VerifyOptions & {
      complete: true;
    } = { algorithms: ['RS256'], issuer: 'barong', ...options };

    const middleware: RequestHandler = function (req, res, next) {
      let authHeader: string;

      try {
        authHeader = req.headers.authorization.split('Bearer ')[1];
      } catch (error) {
        throw new UnauthorizedException(
          'Signature verification raised: Authorization header is missing or malformed',
        );
      }

      try {
        (req as any).session = verify(
          authHeader,
          barongJwtPublicKey,
          verificationOptions,
        );
      } catch (error) {
        throw new ForbiddenException(`Signature verification raised: ${error}`);
      }

      next();
    };

    middleware.unless = unless;
    return middleware;
  };

  use = this.sessionVerifier();
}
