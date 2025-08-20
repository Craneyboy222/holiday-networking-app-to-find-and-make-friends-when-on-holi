import type { NextApiRequest, NextApiResponse } from 'next';
import { getUsers, getUserById, createUser, updateUser, deleteUser } from '../../lib/db';
import { verifyToken } from '../../lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;

  switch (method) {
    case 'GET':
      try {
        const users = await getUsers();
        res.status(200).json(users);
      } catch (error) {
        console.error('Error retrieving users:', error);
        res.status(500).json({ error: 'Internal Server Error' });
      }
      break;
    case 'POST':
      try {
        const { username, email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await createUser({ username, email, password_hash: hashedPassword });
        res.status(201).json(newUser);
      } catch (error) {
        console.error('Error creating user:', error);
        res.status(500).json({ error: 'Internal Server Error' });
      }
      break;
    case 'PUT':
      try {
        const token = req.headers.authorization?.split(' ')[1];
        const decoded = verifyToken(token!);
        const userId = decoded.userId;
        const updatedUser = await updateUser(userId, req.body);
        res.status(200).json(updatedUser);
      } catch (error) {
        console.error('Error updating user:', error);
        res.status(500).json({ error: 'Internal Server Error' });
      }
      break;
    case 'DELETE':
      try {
        const token = req.headers.authorization?.split(' ')[1];
        const decoded = verifyToken(token!);
        const userId = decoded.userId;
        await deleteUser(userId);
        res.status(204).end();
      } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).json({ error: 'Internal Server Error' });
      }
      break;
    default:
      res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}