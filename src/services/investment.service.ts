import { Investment, InvestmentType } from '../../generated/prisma'
import { InvestmentRepository, CreateInvestmentData, UpdateInvestmentData } from '../repositories/investment.repository'

export class InvestmentService {
  private investmentRepository: InvestmentRepository

  constructor() {
    this.investmentRepository = new InvestmentRepository()
  }

  async createInvestment(data: CreateInvestmentData): Promise<Investment> {
    if (data.investedAmount <= 0) {
      throw new Error('Investment amount must be greater than zero')
    }
    
    if (data.investmentDate && new Date(data.investmentDate) > new Date()) {
      throw new Error('Investment date cannot be in the future')
    }

    if (!data.name.trim()) {
      throw new Error('Investment name is required')
    }

    return await this.investmentRepository.create(data)
  }

  async getAllInvestments(): Promise<Investment[]> {
    return await this.investmentRepository.findAll()
  }

  async getInvestmentById(id: string): Promise<Investment> {
    const investment = await this.investmentRepository.findById(id)
    
    if (!investment) {
      throw new Error('Investment not found')
    }

    return investment
  }

  async updateInvestment(id: string, data: UpdateInvestmentData): Promise<Investment> {
    await this.getInvestmentById(id) // Check if exists

    if (data.investedAmount !== undefined && data.investedAmount <= 0) {
      throw new Error('Investment amount must be greater than zero')
    }

    if (data.investmentDate && new Date(data.investmentDate) > new Date()) {
      throw new Error('Investment date cannot be in the future')
    }

    if (data.name !== undefined && !data.name.trim()) {
      throw new Error('Investment name cannot be empty')
    }

    return await this.investmentRepository.update(id, data)
  }

  async deleteInvestment(id: string): Promise<Investment> {
    await this.getInvestmentById(id) // Check if exists
    return await this.investmentRepository.delete(id)
  }

  async getInvestmentsByType(type: InvestmentType): Promise<Investment[]> {
    return await this.investmentRepository.findByType(type)
  }

  async getTotalInvestedAmount(): Promise<number> {
    const investments = await this.investmentRepository.findAll()
    return investments.reduce((total: number, investment: Investment) => total + investment.investedAmount, 0)
  }
}