import express from 'express';
export const api = express.Router();
api.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});
api.get('/info', (_req, res) => {
  res.json({ name: "holiday networking app to find and make friends when on holiday", description: "Modern holiday networking app to find and make friends when on holiday app with enterprise quality.", quality: 'enterprise' });
});
export default api;
