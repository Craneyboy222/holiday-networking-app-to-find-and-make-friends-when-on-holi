import { Request, Response, NextFunction } from 'express';

const rolesPermissions = {
    admin: ['read', 'write', 'delete'],
    user: ['read', 'write'],
    guest: ['read']
};

const checkRole = (role: string, permission: string) => (req: Request, res: Response, next: NextFunction) => {
    const userRole = req.user.role;
    if (rolesPermissions[userRole] && rolesPermissions[userRole].includes(permission)) {
        next();
    } else {
        res.status(403).send('Permission Denied');
    }
};

export { checkRole };