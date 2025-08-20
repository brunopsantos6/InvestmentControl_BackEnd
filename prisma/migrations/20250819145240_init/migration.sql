-- CreateEnum
CREATE TYPE "public"."InvestmentType" AS ENUM ('STOCK', 'FUND', 'BOND', 'CRYPTO', 'OTHER');

-- CreateTable
CREATE TABLE "public"."Investment" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "type" "public"."InvestmentType" NOT NULL,
    "investedAmount" DOUBLE PRECISION NOT NULL,
    "investmentDate" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Investment_pkey" PRIMARY KEY ("id")
);
