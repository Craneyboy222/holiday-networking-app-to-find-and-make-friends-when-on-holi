import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function seedUsers() {
  const users = [
    { username: 'john_doe', email: 'john@example.com', password_hash: 'hashed_password_1', language_preference: 'en' },
    { username: 'jane_smith', email: 'jane@example.com', password_hash: 'hashed_password_2', language_preference: 'es' }
  ];
  for (const user of users) {
    await prisma.user.create({ data: user });
  }
}