/**
 * @openapi
 * components:
 *   schemas:
 *     Investment:
 *       type: object
 *       properties:
 *         id:
 *           type: string
 *           format: uuid
 *           description: Unique identifier for the investment
 *           example: "550e8400-e29b-41d4-a716-446655440000"
 *         name:
 *           type: string
 *           description: Name of the investment
 *           example: "Apple Inc."
 *         type:
 *           $ref: '#/components/schemas/InvestmentType'
 *         investedAmount:
 *           type: number
 *           format: float
 *           description: Amount invested
 *           example: 15000.00
 *         investmentDate:
 *           type: string
 *           format: date-time
 *           description: Date of the investment
 *           example: "2024-01-15T00:00:00.000Z"
 *       required:
 *         - id
 *         - name
 *         - type
 *         - investedAmount
 *         - investmentDate
 *
 *     CreateInvestment:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           description: Name of the investment
 *           minLength: 1
 *           maxLength: 255
 *           example: "Apple Inc."
 *         type:
 *           $ref: '#/components/schemas/InvestmentType'
 *         investedAmount:
 *           type: number
 *           format: float
 *           description: Amount invested (must be greater than 0)
 *           minimum: 0.01
 *           example: 15000.00
 *         investmentDate:
 *           type: string
 *           format: date-time
 *           description: Date of the investment (cannot be in the future)
 *           example: "2024-01-15T00:00:00.000Z"
 *       required:
 *         - name
 *         - type
 *         - investedAmount
 *         - investmentDate
 *
 *     UpdateInvestment:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *           description: Name of the investment
 *           minLength: 1
 *           maxLength: 255
 *           example: "Microsoft Corporation"
 *         type:
 *           $ref: '#/components/schemas/InvestmentType'
 *         investedAmount:
 *           type: number
 *           format: float
 *           description: Amount invested (must be greater than 0)
 *           minimum: 0.01
 *           example: 20000.00
 *         investmentDate:
 *           type: string
 *           format: date-time
 *           description: Date of the investment (cannot be in the future)
 *           example: "2024-02-15T00:00:00.000Z"
 *
 *     InvestmentType:
 *       type: string
 *       enum:
 *         - STOCK
 *         - FUND
 *         - BOND
 *         - CRYPTO
 *         - OTHER
 *       description: |
 *         Type of investment:
 *         * `STOCK` - Stocks/Shares
 *         * `FUND` - Investment Funds
 *         * `BOND` - Bonds/Fixed Income
 *         * `CRYPTO` - Cryptocurrencies
 *         * `OTHER` - Other investment types
 *       example: "STOCK"
 *
 *     TotalInvestedResponse:
 *       type: object
 *       properties:
 *         totalInvestedAmount:
 *           type: number
 *           format: float
 *           description: Total amount invested across all investments
 *           example: 150000.50
 *       required:
 *         - totalInvestedAmount
 *
 *     Error:
 *       type: object
 *       properties:
 *         error:
 *           type: string
 *           description: Error message describing what went wrong
 *           example: "Investment not found"
 *       required:
 *         - error
 *
 *   parameters:
 *     InvestmentId:
 *       name: id
 *       in: path
 *       required: true
 *       description: Investment unique identifier (UUID)
 *       schema:
 *         type: string
 *         format: uuid
 *         example: "550e8400-e29b-41d4-a716-446655440000"
 *
 *     InvestmentTypeParam:
 *       name: type
 *       in: path
 *       required: true
 *       description: Type of investment to filter by
 *       schema:
 *         $ref: '#/components/schemas/InvestmentType'
 *       example: "STOCK"
 */

/**
 * @openapi
 * /api/investments:
 *   get:
 *     tags:
 *       - Investments
 *     summary: Get all investments
 *     description: Retrieve a complete list of all investments ordered by investment date (newest first)
 *     responses:
 *       '200':
 *         description: List of investments retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Investment'
 *             examples:
 *               success:
 *                 summary: Successful response with investments
 *                 value:
 *                   - id: "550e8400-e29b-41d4-a716-446655440000"
 *                     name: "Apple Inc."
 *                     type: "STOCK"
 *                     investedAmount: 15000.00
 *                     investmentDate: "2024-01-15T00:00:00.000Z"
 *                   - id: "550e8400-e29b-41d4-a716-446655440001"
 *                     name: "Bitcoin"
 *                     type: "CRYPTO"
 *                     investedAmount: 10000.00
 *                     investmentDate: "2024-01-10T00:00:00.000Z"
 *       '500':
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *   post:
 *     tags:
 *       - Investments
 *     summary: Create new investment
 *     description: Create a new investment record with validation
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateInvestment'
 *           examples:
 *             stock:
 *               summary: Stock investment
 *               value:
 *                 name: "Apple Inc."
 *                 type: "STOCK"
 *                 investedAmount: 15000.00
 *                 investmentDate: "2024-01-15T00:00:00.000Z"
 *             crypto:
 *               summary: Cryptocurrency investment
 *               value:
 *                 name: "Bitcoin"
 *                 type: "CRYPTO"
 *                 investedAmount: 10000.00
 *                 investmentDate: "2024-01-20T00:00:00.000Z"
 *     responses:
 *       '201':
 *         description: Investment created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Investment'
 *       '400':
 *         description: Invalid input data
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             examples:
 *               invalidAmount:
 *                 summary: Invalid investment amount
 *                 value:
 *                   error: "Investment amount must be greater than zero"
 *               emptyName:
 *                 summary: Empty investment name
 *                 value:
 *                   error: "Investment name is required"
 *               futureDate:
 *                 summary: Future investment date
 *                 value:
 *                   error: "Investment date cannot be in the future"
 */

/**
 * @openapi
 * /api/investments/{id}:
 *   get:
 *     tags:
 *       - Investments
 *     summary: Get investment by ID
 *     description: Retrieve a specific investment using its unique identifier
 *     parameters:
 *       - $ref: '#/components/parameters/InvestmentId'
 *     responses:
 *       '200':
 *         description: Investment retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Investment'
 *       '400':
 *         description: Missing or invalid investment ID
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             examples:
 *               missingId:
 *                 summary: Missing investment ID
 *                 value:
 *                   error: "Missing investment id"
 *       '404':
 *         description: Investment not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             examples:
 *               notFound:
 *                 summary: Investment not found
 *                 value:
 *                   error: "Investment not found"
 *
 *   put:
 *     tags:
 *       - Investments
 *     summary: Update investment
 *     description: Update an existing investment with validation
 *     parameters:
 *       - $ref: '#/components/parameters/InvestmentId'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/UpdateInvestment'
 *           examples:
 *             partial:
 *               summary: Partial update
 *               value:
 *                 name: "Microsoft Corporation"
 *                 investedAmount: 20000.00
 *             full:
 *               summary: Full update
 *               value:
 *                 name: "Google Inc."
 *                 type: "STOCK"
 *                 investedAmount: 25000.00
 *                 investmentDate: "2024-02-01T00:00:00.000Z"
 *     responses:
 *       '200':
 *         description: Investment updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Investment'
 *       '400':
 *         description: Invalid input data or missing ID
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             examples:
 *               missingId:
 *                 summary: Missing investment ID
 *                 value:
 *                   error: "Missing investment id"
 *               invalidAmount:
 *                 summary: Invalid amount
 *                 value:
 *                   error: "Investment amount must be greater than zero"
 *               emptyName:
 *                 summary: Empty name
 *                 value:
 *                   error: "Investment name cannot be empty"
 *               futureDate:
 *                 summary: Future date
 *                 value:
 *                   error: "Investment date cannot be in the future"
 *       '404':
 *         description: Investment not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *
 *   delete:
 *     tags:
 *       - Investments
 *     summary: Delete investment
 *     description: Delete an existing investment permanently
 *     parameters:
 *       - $ref: '#/components/parameters/InvestmentId'
 *     responses:
 *       '204':
 *         description: Investment deleted successfully (no content)
 *       '400':
 *         description: Missing investment ID
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *             examples:
 *               missingId:
 *                 summary: Missing investment ID
 *                 value:
 *                   error: "Missing investment id"
 *       '404':
 *         description: Investment not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

/**
 * @openapi
 * /api/investments/type/{type}:
 *   get:
 *     tags:
 *       - Investments
 *     summary: Get investments by type
 *     description: Retrieve all investments filtered by their type, ordered by investment date (newest first)
 *     parameters:
 *       - $ref: '#/components/parameters/InvestmentTypeParam'
 *     responses:
 *       '200':
 *         description: Investments retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Investment'
 *             examples:
 *               stocks:
 *                 summary: Stock investments
 *                 value:
 *                   - id: "550e8400-e29b-41d4-a716-446655440000"
 *                     name: "Apple Inc."
 *                     type: "STOCK"
 *                     investedAmount: 15000.00
 *                     investmentDate: "2024-01-15T00:00:00.000Z"
 *                   - id: "550e8400-e29b-41d4-a716-446655440002"
 *                     name: "Microsoft Corporation"
 *                     type: "STOCK"
 *                     investedAmount: 20000.00
 *                     investmentDate: "2024-01-10T00:00:00.000Z"
 *               empty:
 *                 summary: No investments found
 *                 value: []
 *       '400':
 *         description: Invalid investment type
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */

/**
 * @openapi
 * /api/investments/total:
 *   get:
 *     tags:
 *       - Investments
 *     summary: Get total invested amount
 *     description: Calculate and return the sum of all invested amounts across all investments
 *     responses:
 *       '200':
 *         description: Total amount calculated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TotalInvestedResponse'
 *             examples:
 *               withInvestments:
 *                 summary: Total with investments
 *                 value:
 *                   totalInvestedAmount: 150000.50
 *               noInvestments:
 *                 summary: No investments
 *                 value:
 *                   totalInvestedAmount: 0
 *       '500':
 *         description: Internal server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */