import { Info } from 'lucide-react';

export const DisclaimerSection = () => (
  <div className="flex items-start gap-3 p-4 bg-secondary rounded-lg border border-border">
    <Info className="w-5 h-5 text-muted-foreground mt-0.5 shrink-0" />
    <p className="text-sm text-muted-foreground italic">
      Note: The dataset did not contain actual human-labeled mood categories. Mood labels were synthetically generated using Valence and Energy thresholds before training the Random Forest model.
    </p>
  </div>
);
