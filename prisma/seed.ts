import { PrismaClient, InvestmentType } from '../generated/prisma';

const prisma = new PrismaClient();

async function main() {
  const investments = await Promise.all([
    prisma.investment.create({
      data: {
        name: 'Apple Inc.',
        type: InvestmentType.STOCK,
        investedAmount: 15000.00,
        investmentDate: new Date('2024-01-15')
      }
    }),
    prisma.investment.create({
      data: {
        name: 'Bitcoin',
        type: InvestmentType.CRYPTO,
        investedAmount: 10000.00,
        investmentDate: new Date('2024-04-20')
      }
    }),
  ])

  console.log('Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })