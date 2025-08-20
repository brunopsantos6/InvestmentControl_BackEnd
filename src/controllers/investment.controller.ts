import { Request, Response } from 'express'
import { InvestmentService } from '../services/investment.service'
import { InvestmentType } from '../../generated/prisma'

export class InvestmentController {
  private investmentService: InvestmentService

  constructor() {
    this.investmentService = new InvestmentService()
  }

  async create(req: Request, res: Response): Promise<void> {
    try {
      const { name, type, investedAmount, investmentDate } = req.body

      const investment = await this.investmentService.createInvestment({
        name,
        type: type as InvestmentType,
        investedAmount: parseFloat(investedAmount),
        investmentDate: new Date(investmentDate)
      })

      res.status(201).json(investment)
    } catch (error) {
      res.status(400).json({ 
        error: error instanceof Error ? error.message : 'Unknown error' 
      })
    }
  }

  async getAll(req: Request, res: Response): Promise<void> {
    try {
      const investments = await this.investmentService.getAllInvestments()
      res.status(200).json(investments)
    } catch (error) {
      res.status(500).json({ 
        error: error instanceof Error ? error.message : 'Unknown error' 
      })
    }
  }

  async getById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params
      if (!id) {
        res.status(400).json({ error: 'Missing investment id' })
        return
      }
      const investment = await this.investmentService.getInvestmentById(id)
      res.status(200).json(investment)
    } catch (error) {
      res.status(404).json({ 
        error: error instanceof Error ? error.message : 'Unknown error' 
      })
    }
  }

  async update(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params
      if (!id) {
        res.status(400).json({ error: 'Missing investment id' })
        return
      }
      const updateData = req.body

      if (updateData.investedAmount) {
        updateData.investedAmount = parseFloat(updateData.investedAmount)
      }

      if (updateData.investmentDate) {
        updateData.investmentDate = new Date(updateData.investmentDate)
      }

      const investment = await this.investmentService.updateInvestment(id, updateData)
      res.status(200).json(investment)
    } catch (error) {
      res.status(400).json({ 
        error: error instanceof Error ? error.message : 'Unknown error' 
      })
    }
  }

  async delete(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params
      if (!id) {
        res.status(400).json({ error: 'Missing investment id' })
        return
      }
      await this.investmentService.deleteInvestment(id)
      res.status(204).send()
    } catch (error) {
      res.status(404).json({ 
        error: error instanceof Error ? error.message : 'Unknown error' 
      })
    }
  }

  async getByType(req: Request, res: Response): Promise<void> {
    try {
      const { type } = req.params
      const investments = await this.investmentService.getInvestmentsByType(type as InvestmentType)
      res.status(200).json(investments)
    } catch (error) {
      res.status(400).json({ 
        error: error instanceof Error ? error.message : 'Unknown error' 
      })
    }
  }

  async getTotalAmount(req: Request, res: Response): Promise<void> {
    try {
      const total = await this.investmentService.getTotalInvestedAmount()
      res.status(200).json({ totalInvestedAmount: total })
    } catch (error) {
      res.status(500).json({ 
        error: error instanceof Error ? error.message : 'Unknown error' 
      })
    }
  }
}