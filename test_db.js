const { PrismaClient } = require('@prisma/client');
const p = new PrismaClient();
p.user.findMany({where: {role: 'admin'}}).then(u => {
  console.log(JSON.stringify(u, null, 2));
}).finally(() => p.$disconnect());
