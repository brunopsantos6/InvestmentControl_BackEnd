import { Router } from 'express'
import { InvestmentController } from '../controllers/investment.controller'

const router = Router()
const investmentController = new InvestmentController()

router.post('/', (req, res) => investmentController.create(req, res))
router.get('/', (req, res) => investmentController.getAll(req, res))
router.get('/total', (req, res) => investmentController.getTotalAmount(req, res))
router.get('/type/:type', (req, res) => investmentController.getByType(req, res))
router.get('/:id', (req, res) => investmentController.getById(req, res))
router.put('/:id', (req, res) => investmentController.update(req, res))
router.delete('/:id', (req, res) => investmentController.delete(req, res))

export default router