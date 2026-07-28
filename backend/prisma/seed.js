require("dotenv").config();

const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const username = "demo";
  const password = "demo1234";

  const existingUser = await prisma.user.findFirst({
    where: { username },
  });

  if (existingUser) {
    console.log(`Demo account already exists: ${username}`);
    return;
  }

  await prisma.user.create({
    data: {
      username,
      password,
      target: 5000,
    },
  });

  console.log(`Created demo account: ${username} / ${password}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });