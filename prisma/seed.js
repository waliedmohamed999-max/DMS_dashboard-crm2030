const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function ensureUser({ email, password, role, name }) {
  const existing = await prisma.user.findUnique({ where: { email } });
  const passwordHash = await bcrypt.hash(password, 10);
  if (existing) {
    await prisma.user.update({
      where: { email },
      data: {
        role,
        name: name || existing.name,
        isActive: true,
        passwordHash,
      },
    });
    return existing;
  }
  return prisma.user.create({
    data: {
      email,
      name,
      role,
      passwordHash,
      isActive: true,
    },
  });
}

async function ensureCompany() {
  const company = await prisma.company.findFirst({ orderBy: { createdAt: "desc" } });
  if (company) return company;
  return prisma.company.create({
    data: {
      name: "DMS",
      code: "crm_dms",
      timezone: "Riyadh (UTC+03:00)",
    },
  });
}

async function main() {
  const channelsCount = await prisma.channel.count();
  if (channelsCount === 0) {
    await prisma.channel.createMany({
      data: [
        { name: "WhatsApp", status: "connected" },
        { name: "Instagram", status: "disconnected" },
        { name: "Facebook", status: "connected" },
      ],
    });
  }

  await ensureCompany();

  await ensureUser({
    email: "waliedmohamed999@gmail.com",
    password: "123456",
    role: "ADMIN",
    name: "Admin",
  });

  await ensureUser({
    email: "manager@dms.local",
    password: "123456",
    role: "MANAGER",
    name: "Manager",
  });

  await ensureUser({
    email: "agent@dms.local",
    password: "123456",
    role: "AGENT",
    name: "Agent",
  });
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
