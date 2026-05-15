import { IOtp } from './../interfaces/otp.interface';
import { Injectable } from '@nestjs/common';
import nodeVault from 'node-vault';

@Injectable()
export class TotpService {
  private vault: ReturnType<typeof nodeVault>;

  constructor() {
    this.vault = nodeVault({
      endpoint: process.env.VAULT_ADDRESS.trim(),
      token: process.env.VAULT_TOKEN.trim(),
    });
  }

  getTotp(uid: string) {
    return this.vault.read(
      `totp/code/${process.env.VAULT_APP_NAME.trim()}_${uid}`,
    ) as unknown as Promise<IOtp>;
  }
}
