import { google } from 'googleapis';
import { Lead } from '../shared/schema';
import { log } from './vite';

interface GoogleSheetsService {
  appendLeadToSheet(lead: Lead): Promise<boolean>;
  exportAllLeadsToSheet(leads: Lead[]): Promise<boolean>;
}

class GoogleSheetsServiceImpl implements GoogleSheetsService {
  private sheets;
  private sheetId: string;
  
  constructor() {
    try {
      const privateKey = process.env.GOOGLE_SHEETS_PRIVATE_KEY?.replace(/\\n/g, '\n');
      
      if (!privateKey) {
        throw new Error('Google Sheets private key is not properly configured');
      }
      
      const auth = new google.auth.JWT({
        email: process.env.GOOGLE_SHEETS_CLIENT_EMAIL,
        key: privateKey,
        scopes: ['https://www.googleapis.com/auth/spreadsheets'],
      });

      this.sheets = google.sheets({ version: 'v4', auth });
      this.sheetId = process.env.GOOGLE_SHEET_ID || '';
      
      if (!this.sheetId) {
        throw new Error('Google Sheet ID is not configured');
      }
      
      log('Google Sheets API initialized successfully', 'sheets');
    } catch (error) {
      log(`Error initializing Google Sheets API: ${error}`, 'sheets');
      throw error;
    }
  }

  /**
   * Append a single lead to the Google Sheet
   */
  async appendLeadToSheet(lead: Lead): Promise<boolean> {
    try {
      const values = this.formatLeadForSheet(lead);
      
      await this.sheets.spreadsheets.values.append({
        spreadsheetId: this.sheetId,
        range: 'Sheet1!A:J', // Assuming we're using the first sheet with columns A through J
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: [values]
        }
      });
      
      log(`Successfully added lead ${lead.id} to Google Sheet`, 'sheets');
      return true;
    } catch (error) {
      log(`Error appending lead to sheet: ${error}`, 'sheets');
      return false;
    }
  }

  /**
   * Export all leads to the Google Sheet (clears existing data and adds all leads)
   */
  async exportAllLeadsToSheet(leads: Lead[]): Promise<boolean> {
    try {
      // First, clear existing data (optional - remove if you want to keep appending)
      await this.sheets.spreadsheets.values.clear({
        spreadsheetId: this.sheetId,
        range: 'Sheet1!A2:J', // Clear everything except the header row
      });
      
      // Format header row
      const headerRow = [
        'ID', 'Name', 'Email', 'Phone', 'Education Level', 
        'Target Countries', 'Verbal Score', 'Quantitative Score', 
        'Total Score', 'Submission Date'
      ];
      
      // Update header row
      await this.sheets.spreadsheets.values.update({
        spreadsheetId: this.sheetId,
        range: 'Sheet1!A1:J1',
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: [headerRow]
        }
      });
      
      // Prepare data rows
      const values = leads.map(lead => this.formatLeadForSheet(lead));
      
      if (values.length === 0) {
        log('No leads to export', 'sheets');
        return true; // No data to export is still a successful operation
      }
      
      // Append all leads
      await this.sheets.spreadsheets.values.append({
        spreadsheetId: this.sheetId,
        range: 'Sheet1!A2:J', // Start from row 2 (after header)
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values
        }
      });
      
      log(`Successfully exported ${leads.length} leads to Google Sheet`, 'sheets');
      return true;
    } catch (error) {
      log(`Error exporting leads to sheet: ${error}`, 'sheets');
      return false;
    }
  }

  /**
   * Helper to format lead data for the sheet
   */
  private formatLeadForSheet(lead: Lead): any[] {
    const targetCountries = Array.isArray(lead.targetCountries) 
      ? lead.targetCountries.join(', ')
      : lead.targetCountries;
      
    const date = new Date(lead.createdAt || Date.now()).toLocaleString();
    
    return [
      lead.id,
      lead.name || '',
      lead.email || '',
      lead.phone || '',
      lead.education || '',
      targetCountries || '',
      lead.verbalScore?.toString() || '',
      lead.quantScore?.toString() || '',
      lead.totalScore?.toString() || '',
      date
    ];
  }
}

// Create and export a singleton instance
let sheetsService: GoogleSheetsService | null = null;

export function getGoogleSheetsService(): GoogleSheetsService {
  if (!sheetsService) {
    try {
      sheetsService = new GoogleSheetsServiceImpl();
    } catch (error) {
      log(`Failed to initialize Google Sheets service: ${error}`, 'sheets');
      // Return a fallback service that logs but doesn't fail
      sheetsService = {
        appendLeadToSheet: async () => {
          log('Google Sheets service not available - appendLeadToSheet called', 'sheets');
          return false;
        },
        exportAllLeadsToSheet: async () => {
          log('Google Sheets service not available - exportAllLeadsToSheet called', 'sheets');
          return false;
        }
      };
    }
  }
  
  return sheetsService;
}