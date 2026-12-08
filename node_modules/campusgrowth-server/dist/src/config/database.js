"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("./env");
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
});
exports.default = prisma;
// Graceful shutdown
process.on('beforeExit', async () => {
    await prisma.$disconnect();
});
