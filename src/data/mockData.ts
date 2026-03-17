// Mock data for Song Mood Prediction System

export const moodDistributionData = [
  { name: 'Happy', value: 3245, color: '#F59E0B' },
  { name: 'Calm', value: 2890, color: '#10B981' },
  { name: 'Energetic', value: 3512, color: '#EF4444' },
  { name: 'Sad', value: 2835, color: '#6366F1' },
];

export const featureImportanceData = [
  { name: 'loudness', importance: 0.142 },
  { name: 'duration_ms', importance: 0.118 },
  { name: 'acousticness', importance: 0.112 },
  { name: 'instrumentalness', importance: 0.105 },
  { name: 'speechiness', importance: 0.098 },
  { name: 'tempo', importance: 0.091 },
  { name: 'danceability', importance: 0.088 },
  { name: 'liveness', importance: 0.075 },
  { name: 'popularity', importance: 0.062 },
  { name: 'key', importance: 0.045 },
  { name: 'mode', importance: 0.032 },
  { name: 'time_signature', importance: 0.020 },
  { name: 'explicit', importance: 0.012 },
];

export const classificationReport = [
  { label: 'Happy', precision: 0.94, recall: 0.93, f1: 0.93, support: 649 },
  { label: 'Calm', precision: 0.92, recall: 0.94, f1: 0.93, support: 578 },
  { label: 'Energetic', precision: 0.95, recall: 0.94, f1: 0.95, support: 702 },
  { label: 'Sad', precision: 0.93, recall: 0.92, f1: 0.93, support: 567 },
];

export const predictionResults = [
  { id: 1, actual: 'Happy', predicted: 'Happy', prob_happy: 0.88, prob_calm: 0.05, prob_energetic: 0.04, prob_sad: 0.03 },
  { id: 2, actual: 'Sad', predicted: 'Sad', prob_happy: 0.02, prob_calm: 0.08, prob_energetic: 0.05, prob_sad: 0.85 },
  { id: 3, actual: 'Energetic', predicted: 'Energetic', prob_happy: 0.10, prob_calm: 0.03, prob_energetic: 0.82, prob_sad: 0.05 },
  { id: 4, actual: 'Calm', predicted: 'Calm', prob_happy: 0.06, prob_calm: 0.84, prob_energetic: 0.04, prob_sad: 0.06 },
  { id: 5, actual: 'Happy', predicted: 'Happy', prob_happy: 0.91, prob_calm: 0.03, prob_energetic: 0.04, prob_sad: 0.02 },
  { id: 6, actual: 'Energetic', predicted: 'Energetic', prob_happy: 0.08, prob_calm: 0.02, prob_energetic: 0.86, prob_sad: 0.04 },
  { id: 7, actual: 'Sad', predicted: 'Calm', prob_happy: 0.05, prob_calm: 0.42, prob_energetic: 0.08, prob_sad: 0.45 },
  { id: 8, actual: 'Happy', predicted: 'Happy', prob_happy: 0.78, prob_calm: 0.12, prob_energetic: 0.06, prob_sad: 0.04 },
  { id: 9, actual: 'Calm', predicted: 'Calm', prob_happy: 0.09, prob_calm: 0.79, prob_energetic: 0.05, prob_sad: 0.07 },
  { id: 10, actual: 'Energetic', predicted: 'Energetic', prob_happy: 0.12, prob_calm: 0.03, prob_energetic: 0.80, prob_sad: 0.05 },
  { id: 11, actual: 'Sad', predicted: 'Sad', prob_happy: 0.04, prob_calm: 0.10, prob_energetic: 0.03, prob_sad: 0.83 },
  { id: 12, actual: 'Happy', predicted: 'Energetic', prob_happy: 0.38, prob_calm: 0.05, prob_energetic: 0.50, prob_sad: 0.07 },
  { id: 13, actual: 'Calm', predicted: 'Calm', prob_happy: 0.07, prob_calm: 0.86, prob_energetic: 0.02, prob_sad: 0.05 },
  { id: 14, actual: 'Energetic', predicted: 'Energetic', prob_happy: 0.06, prob_calm: 0.02, prob_energetic: 0.88, prob_sad: 0.04 },
  { id: 15, actual: 'Sad', predicted: 'Sad', prob_happy: 0.03, prob_calm: 0.11, prob_energetic: 0.02, prob_sad: 0.84 },
];

export const clusterScatterData = Array.from({ length: 200 }, (_, i) => {
  const cluster = i % 4;
  const centers = [
    { x: -2.5, y: 1.5 },
    { x: 2.0, y: 2.5 },
    { x: -1.0, y: -2.5 },
    { x: 3.0, y: -1.5 },
  ];
  return {
    x: centers[cluster].x + (Math.random() - 0.5) * 3,
    y: centers[cluster].y + (Math.random() - 0.5) * 3,
    cluster,
  };
});

export const clusterSummary = [
  { cluster: 0, danceability: 0.621, energy: 0.745, loudness: -6.12, acousticness: 0.112, instrumentalness: 0.008, valence: 0.684, tempo: 128.4 },
  { cluster: 1, danceability: 0.482, energy: 0.385, loudness: -11.45, acousticness: 0.654, instrumentalness: 0.245, valence: 0.312, tempo: 98.2 },
  { cluster: 2, danceability: 0.735, energy: 0.812, loudness: -4.85, acousticness: 0.045, instrumentalness: 0.001, valence: 0.756, tempo: 135.6 },
  { cluster: 3, danceability: 0.558, energy: 0.521, loudness: -8.92, acousticness: 0.342, instrumentalness: 0.125, valence: 0.445, tempo: 112.8 },
];

export const sampleDatasetPreview = [
  { track_id: 'abc123', popularity: 72, danceability: 0.735, energy: 0.812, loudness: -4.85, speechiness: 0.042, acousticness: 0.045, instrumentalness: 0.001, liveness: 0.112, valence: 0.756, tempo: 135.6, mode: 1, key: 5, time_signature: 4, explicit: 1 },
  { track_id: 'def456', popularity: 45, danceability: 0.482, energy: 0.385, loudness: -11.45, speechiness: 0.035, acousticness: 0.654, instrumentalness: 0.245, liveness: 0.089, valence: 0.312, tempo: 98.2, mode: 0, key: 2, time_signature: 4, explicit: 0 },
  { track_id: 'ghi789', popularity: 88, danceability: 0.621, energy: 0.745, loudness: -6.12, speechiness: 0.058, acousticness: 0.112, instrumentalness: 0.008, liveness: 0.225, valence: 0.684, tempo: 128.4, mode: 1, key: 9, time_signature: 4, explicit: 1 },
  { track_id: 'jkl012', popularity: 31, danceability: 0.558, energy: 0.521, loudness: -8.92, speechiness: 0.028, acousticness: 0.342, instrumentalness: 0.125, liveness: 0.145, valence: 0.445, tempo: 112.8, mode: 1, key: 7, time_signature: 3, explicit: 0 },
  { track_id: 'mno345', popularity: 56, danceability: 0.692, energy: 0.668, loudness: -7.25, speechiness: 0.045, acousticness: 0.198, instrumentalness: 0.032, liveness: 0.178, valence: 0.582, tempo: 122.1, mode: 0, key: 11, time_signature: 4, explicit: 1 },
];

export const pipelineSteps = [
  { label: 'Load Dataset', description: 'Read CSV file with audio features', done: true },
  { label: 'Remove Duplicates', description: 'Drop duplicate track entries', done: true },
  { label: 'Handle Missing', description: 'Drop rows with missing values in key columns', done: true },
  { label: 'Generate Labels', description: 'Create mood labels using valence & energy thresholds', done: true },
  { label: 'Select Features', description: 'Pick 13 audio descriptors for training', done: true },
  { label: 'Train/Test Split', description: '80/20 stratified split', done: true },
  { label: 'Train Model', description: 'Random Forest with 100 trees, depth=16', done: true },
  { label: 'Predict Moods', description: 'Generate predictions & probability scores', done: true },
  { label: 'Cluster Songs', description: 'KMeans clustering + PCA visualization', done: true },
];
