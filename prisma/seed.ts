import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
(async () => {
  try {
    await prisma.item.create({ data: { title: "Getting started with holiday networking app to find and make friends when on holiday", description: "Your first record in the system." } });
  } finally {
    await prisma.$disconnect();
  }
})();
