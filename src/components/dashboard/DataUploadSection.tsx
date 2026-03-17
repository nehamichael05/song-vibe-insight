import { useState } from 'react';
import { Upload, CheckCircle2, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import { DashboardCard } from './DashboardCard';
import { sampleDatasetPreview } from '@/data/mockData';

export const DataUploadSection = () => {
  const [uploaded, setUploaded] = useState(false);

  const columns = uploaded ? Object.keys(sampleDatasetPreview[0]) : [];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
      <header>
        <h2 className="text-2xl font-bold tracking-tight text-foreground">Dataset Upload</h2>
        <p className="text-muted-foreground">Upload a CSV file to begin analysis</p>
      </header>

      <DashboardCard>
        <div
          onClick={() => setUploaded(true)}
          className="border-2 border-dashed border-border rounded-xl p-12 text-center hover:border-primary/40 transition-colors cursor-pointer"
        >
          <div className="w-14 h-14 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
            <Upload className="w-6 h-6 text-muted-foreground" />
          </div>
          <h4 className="text-lg font-semibold text-foreground">Click to upload or drag and drop</h4>
          <p className="text-sm text-muted-foreground mt-1">CSV files only (max. 10MB)</p>
        </div>

        {uploaded && (
          <div className="mt-6 p-4 bg-indigo-light border border-primary/20 rounded-lg flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-primary" />
              <div>
                <p className="text-sm font-semibold text-foreground">dataset.csv</p>
                <p className="text-xs text-muted-foreground">12,482 rows • 15 columns detected</p>
              </div>
            </div>
            <FileText className="w-4 h-4 text-muted-foreground" />
          </div>
        )}
      </DashboardCard>

      {uploaded && (
        <>
          <DashboardCard title="Detected Columns" icon={FileText}>
            <div className="flex flex-wrap gap-2">
              {columns.map(col => (
                <span key={col} className="px-3 py-1 bg-secondary text-secondary-foreground text-xs font-mono rounded-md">
                  {col}
                </span>
              ))}
            </div>
          </DashboardCard>

          <DashboardCard title="Preview (First 5 Rows)">
            <div className="overflow-x-auto">
              <table className="w-full text-xs font-mono">
                <thead>
                  <tr className="border-b border-border">
                    {columns.slice(0, 8).map(col => (
                      <th key={col} className="text-left py-2 px-3 font-semibold text-muted-foreground uppercase tracking-wider whitespace-nowrap">{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sampleDatasetPreview.map((row, i) => (
                    <tr key={i} className="border-b border-border/50 hover:bg-secondary/50 transition-colors">
                      {columns.slice(0, 8).map(col => (
                        <td key={col} className="py-2 px-3 tabular-nums whitespace-nowrap">{String((row as Record<string, unknown>)[col])}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DashboardCard>
        </>
      )}
    </motion.div>
  );
};
