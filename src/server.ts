import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import investmentRoutes from './routes/investment.routes';

const app = express();

// Swagger config
const swaggerOptions = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'Investment Control API',
      version: '1.0.0',
      description: 'API para controle de investimentos',
      contact: {
        name: 'Bruno P. Santos',
        email: 'peresbruno6@gmail.com'
      }
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 3000}`,
        description: 'Development server'
      }
    ]
  },
  apis: ['./src/schemas/*.ts',]
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

// Middlewares
function logger(req: Request, res: Response, next: NextFunction) {
  res.on('finish', () => {
    console.log(`${res.statusCode} \t ${req.method} \t ${req.originalUrl}`);
  });
  next();
}

app.use(logger);
app.use(cors({
  origin: ['http://localhost:4200', 'http://localhost:3000'],
  credentials: true
}));
app.use(express.json());

// Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use('/api/investments', investmentRoutes);

// API Documentation redirect
app.get('/', (req, res) => {
  res.redirect('/api-docs');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Endpoints documentation at http://localhost:${PORT}/api-docs`);

  console.log('\nREQUESTS:');
  console.log('CODE | METHOD | URL\n');
});