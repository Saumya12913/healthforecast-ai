import fs from 'fs';
import csv from 'csv-parser';
import { getDatasetProfile } from '../ml/datasetLoader.js';
import { logAudit } from '../middleware/auth.js';

export const getSummary = async (req, res) => {
  try {
    const profile = await getDatasetProfile();
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const uploadCSV = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No CSV file uploaded.' });
    }

    const filePath = req.file.path;
    const results = [];
    let rowCount = 0;
    const missingProfile = {};

    fs.createReadStream(filePath)
      .pipe(csv())
      .on('data', (data) => {
        rowCount++;
        if (rowCount <= 100) results.push(data);
        for (const [key, val] of Object.entries(data)) {
          if (val === '?' || val === '' || val === undefined) {
            missingProfile[key] = (missingProfile[key] || 0) + 1;
          }
        }
      })
      .on('end', async () => {
        try { fs.unlinkSync(filePath); } catch {}
        await logAudit(req, 'UPLOAD_DATASET_CSV', 'DATASET', `Uploaded ${req.file.originalname} (${rowCount} rows)`);

        res.json({
          status: 'VALIDATED',
          fileName: req.file.originalname,
          totalRows: rowCount,
          columnsDetected: results.length > 0 ? Object.keys(results[0]) : [],
          missingValuesSummary: missingProfile,
          sampleRowsPreview: results.slice(0, 5),
          message: `Successfully validated ${rowCount} healthcare encounter records.`
        });
      })
      .on('error', (err) => {
        res.status(500).json({ message: `CSV parse error: ${err.message}` });
      });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
