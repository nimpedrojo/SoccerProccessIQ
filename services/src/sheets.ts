import 'dotenv/config';
import { google } from 'googleapis';

export async function getSheetsClient() {
  const auth = new google.auth.GoogleAuth({
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    credentials: JSON.parse(process.env.GCP_SA_JSON || '{}')
  });
  const client = await auth.getClient();
  return google.sheets({ version: 'v4', auth: client });
}

export async function writeRange(range: string, values: (string|number|null)[][]) {
  const sheets = await getSheetsClient();
  const spreadsheetId = process.env.SHEETS_SPREADSHEET_ID!;
  await sheets.spreadsheets.values.update({
    spreadsheetId,
    range,
    valueInputOption: 'USER_ENTERED',
    requestBody: { values }
  });
}

export async function readRange(range: string) {
  const sheets = await getSheetsClient();
  const spreadsheetId = process.env.SHEETS_SPREADSHEET_ID!;
  const res = await sheets.spreadsheets.values.get({ spreadsheetId, range });
  return res.data.values ?? [];
}