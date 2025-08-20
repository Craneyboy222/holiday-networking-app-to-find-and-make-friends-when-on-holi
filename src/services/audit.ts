import { AuditLog } from '../models/AuditLog';

export const logEvent = async (userId: string, action: string, details: string) => {
    const logEntry = new AuditLog({ userId, action, details, timestamp: new Date() });
    await logEntry.save();
};