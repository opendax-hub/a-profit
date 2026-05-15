import { Injectable } from '@nestjs/common';
import { google } from 'googleapis';

@Injectable()
export class GoogleSheetService {
  async readGoogleSheet(credential, id, sheet) {
    const sheets = google.sheets('v4');
    const jwtClient = new google.auth.JWT(
      credential.client_email,
      null,
      credential.private_key,
      [
        'https://www.googleapis.com/auth/drive',
        'https://www.googleapis.com/auth/drive.file',
        'https://www.googleapis.com/auth/spreadsheets',
      ],
      null,
    );
    const result = await sheets.spreadsheets.values.get({
      auth: jwtClient,
      spreadsheetId: id,
      range: sheet,
    });

    return result.data.values.slice(1);
  }
}
