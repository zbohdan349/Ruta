-- CreateEnum
CREATE TYPE "ServiceRequestReason" AS ENUM ('NEED_HELP', 'WATER', 'NAPKINS');

-- CreateEnum
CREATE TYPE "BillPaymentPreference" AS ENUM ('CASH', 'CARD');

-- CreateEnum
CREATE TYPE "Allergen" AS ENUM ('GLUTEN', 'CRUSTACEANS', 'EGGS', 'FISH', 'PEANUTS', 'SOY', 'MILK', 'TREE_NUTS', 'CELERY', 'MUSTARD', 'SESAME', 'SULPHITES', 'LUPIN', 'MOLLUSCS');

-- CreateEnum
CREATE TYPE "DietaryTag" AS ENUM ('VEGETARIAN', 'VEGAN', 'SPICY');

-- AlterTable
ALTER TABLE "MenuCategory" ADD COLUMN     "descriptionEn" TEXT,
ADD COLUMN     "nameEn" TEXT;

-- AlterTable
ALTER TABLE "MenuItem" ADD COLUMN     "allergenInfoConfirmed" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "allergens" "Allergen"[] DEFAULT ARRAY[]::"Allergen"[],
ADD COLUMN     "descriptionEn" TEXT,
ADD COLUMN     "dietaryTags" "DietaryTag"[] DEFAULT ARRAY[]::"DietaryTag"[],
ADD COLUMN     "nameEn" TEXT,
ADD COLUMN     "portionLabel" TEXT;

-- AlterTable
ALTER TABLE "Order" ADD COLUMN     "comment" TEXT,
ADD COLUMN     "guestCancelNote" TEXT,
ADD COLUMN     "idempotencyKey" TEXT;

-- AlterTable
ALTER TABLE "OrderItem" ADD COLUMN     "nameEnSnapshot" TEXT;

-- AlterTable
ALTER TABLE "ServiceRequest" ADD COLUMN     "paymentPreference" "BillPaymentPreference",
ADD COLUMN     "reason" "ServiceRequestReason";

-- CreateTable
CREATE TABLE "MenuItemAvailabilityEvent" (
    "id" UUID NOT NULL,
    "menuItemId" UUID NOT NULL,
    "isAvailable" BOOLEAN NOT NULL,
    "changedById" UUID NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "MenuItemAvailabilityEvent_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "MenuItemAvailabilityEvent_menuItemId_createdAt_idx" ON "MenuItemAvailabilityEvent"("menuItemId", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "Order_idempotencyKey_key" ON "Order"("idempotencyKey");

-- AddForeignKey
ALTER TABLE "MenuItemAvailabilityEvent" ADD CONSTRAINT "MenuItemAvailabilityEvent_menuItemId_fkey" FOREIGN KEY ("menuItemId") REFERENCES "MenuItem"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MenuItemAvailabilityEvent" ADD CONSTRAINT "MenuItemAvailabilityEvent_changedById_fkey" FOREIGN KEY ("changedById") REFERENCES "StaffUser"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- Manual (not described by Prisma): one OPEN request of each type per table.
-- A repeated call or bill, while the request is open, returns the existing record.
CREATE UNIQUE INDEX "ServiceRequest_one_open_per_table_type"
  ON "ServiceRequest"("tableId", "type")
  WHERE "status" = 'OPEN';

-- Manual: integrity constraints for the new fields.
ALTER TABLE "ServiceRequest" ADD CONSTRAINT "ServiceRequest_reason_only_call"
  CHECK ("reason" IS NULL OR "type" = 'CALL_WAITER');
ALTER TABLE "ServiceRequest" ADD CONSTRAINT "ServiceRequest_paymentPreference_only_bill"
  CHECK ("paymentPreference" IS NULL OR "type" = 'REQUEST_BILL');
ALTER TABLE "Order" ADD CONSTRAINT "Order_comment_length"
  CHECK ("comment" IS NULL OR char_length("comment") <= 200);
ALTER TABLE "Order" ADD CONSTRAINT "Order_guestCancelNote_length"
  CHECK ("guestCancelNote" IS NULL OR char_length("guestCancelNote") <= 200);
