import { PrismaClient, Investment, InvestmentType } from '../../generated/prisma'

const prisma = new PrismaClient()

export interface CreateInvestmentData {
  name: string
  type: InvestmentType
  investedAmount: number
  investmentDate: Date
}

export interface UpdateInvestmentData {
  name?: string
  type?: InvestmentType
  investedAmount?: number
  investmentDate?: Date
}

export class InvestmentRepository {
  async create(data: CreateInvestmentData): Promise<Investment> {
    return await prisma.investment.create({
      data
    })
  }

  async findAll(): Promise<Investment[]> {
    return await prisma.investment.findMany({
      orderBy: {
        investmentDate: 'desc'
      }
    })
  }

  async findById(id: string): Promise<Investment | null> {
    return await prisma.investment.findUnique({
      where: { id }
    })
  }

  async update(id: string, data: UpdateInvestmentData): Promise<Investment> {
    return await prisma.investment.update({
      where: { id },
      data
    })
  }

  async delete(id: string): Promise<Investment> {
    return await prisma.investment.delete({
      where: { id }
    })
  }

  async findByType(type: InvestmentType): Promise<Investment[]> {
    return await prisma.investment.findMany({
      where: { type },
      orderBy: {
        investmentDate: 'desc'
      }
    })
  }
}