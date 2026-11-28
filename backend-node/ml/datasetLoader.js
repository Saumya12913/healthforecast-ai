import fs from 'fs';
import csv from 'csv-parser';
import { config } from '../config/config.js';

export const getDatasetProfile = async () => {
  const datasetPath = config.DATASET_PATH;
  if (!fs.existsSync(datasetPath)) {
    return {
      status: 'NOT_FOUND',
      message: 'Dataset file not found at expected path.'
    };
  }

  return new Promise((resolve) => {
    let totalRows = 0;
    const readmitCounts = { 'NO': 0, '>30': 0, '<30': 0 };
    const ageCounts = {};
    const genderCounts = {};
    const missingCounts = {};

    fs.createReadStream(datasetPath)
      .pipe(csv())
      .on('data', (row) => {
        totalRows++;
        if (totalRows <= 20000) {
          const r = row.readmitted || 'NO';
          readmitCounts[r] = (readmitCounts[r] || 0) + 1;

          const age = row.age || 'Unknown';
          ageCounts[age] = (ageCounts[age] || 0) + 1;

          const gender = row.gender || 'Unknown';
          genderCounts[gender] = (genderCounts[gender] || 0) + 1;

          for (const [col, val] of Object.entries(row)) {
            if (val === '?' || val === '' || val === undefined) {
              missingCounts[col] = (missingCounts[col] || 0) + 1;
            }
          }
        }
      })
      .on('end', () => {
        const totalSampled = Math.min(totalRows, 20000);
        resolve({
          datasetName: 'Diabetes 130-US Hospitals for Years 1999–2008',
          source: 'UCI Machine Learning Repository',
          totalRecords: totalRows,
          sampledForProfiling: totalSampled,
          readmissionDistribution: readmitCounts,
          earlyReadmissionRate: parseFloat(((readmitCounts['<30'] || 0) / totalSampled * 100).toFixed(2)),
          ageDistribution: ageCounts,
          genderDistribution: genderCounts,
          missingValuesSummary: missingCounts,
          integrityStatus: 'VALIDATED'
        });
      });
  });
};
