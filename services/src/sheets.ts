// services/src/sheets.ts
import 'dotenv/config';
import { google, sheets_v4 } from 'googleapis';

export async function getSheetsClient(): Promise<sheets_v4.Sheets> {
  const auth = new google.auth.GoogleAuth({
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    credentials: JSON.parse(process.env.GCP_SA_JSON || '{}'),
  });

  // Opción A (recomendada): pasar el GoogleAuth al constructor
  return google.sheets({ version: 'v4', auth });

  // Opción B (alternativa): setear auth global y no pasar 'auth' aquí
  // const authClient = await auth.getClient();
  // google.options({ auth: authClient });
  // return google.sheets({ version: 'v4' });
}

export async function writeRange(range: string, values: (string | number | null)[][]) {
  const sheets = await getSheetsClient();
  const spreadsheetId = process.env.SHEETS_SPREADSHEET_ID!;
  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range,
    valueInputOption: 'USER_ENTERED',
    requestBody: { values },
  });
}

export async function readRange(range: string) {
  const sheets = await getSheetsClient();
  const spreadsheetId = process.env.SHEETS_SPREADSHEET_ID!;
  const res = await sheets.spreadsheets.values.get({ spreadsheetId, range });
  return res.data.values ?? [];
}
