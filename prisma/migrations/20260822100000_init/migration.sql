-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "username" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "displayName" TEXT NOT NULL,
    "cabang" TEXT NOT NULL DEFAULT 'Head Office Jakarta',
    "status" TEXT NOT NULL DEFAULT 'Aktif',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Session" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "token" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "expiresAt" DATETIME NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Session_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "MaterialModule" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "driverTypes" TEXT NOT NULL,
    "externalLinkUrl" TEXT,
    "externalLinkLabel" TEXT,
    "pages" TEXT NOT NULL,
    "updatedAt" DATETIME NOT NULL,
    "updatedBy" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "DriverSubmission" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "refCode" TEXT NOT NULL,
    "driverName" TEXT NOT NULL,
    "nikKtp" TEXT NOT NULL,
    "noHp" TEXT NOT NULL,
    "driverType" TEXT NOT NULL,
    "cabangHub" TEXT NOT NULL,
    "tanggalLahir" TEXT,
    "alamatLengkap" TEXT,
    "jabatan" TEXT,
    "kotaPenempatan" TEXT,
    "operationLeadName" TEXT,
    "progressPercent" INTEGER NOT NULL DEFAULT 0,
    "currentPageIndex" INTEGER NOT NULL DEFAULT 0,
    "totalPages" INTEGER NOT NULL DEFAULT 5,
    "isCompleted" BOOLEAN NOT NULL DEFAULT false,
    "isSigned" BOOLEAN NOT NULL DEFAULT false,
    "signedAt" TEXT,
    "signatureUrl" TEXT,
    "startedAt" TEXT NOT NULL,
    "completedAt" TEXT,
    "readingDurationMinutes" INTEGER,
    "suratPernyataanData" TEXT
);

-- CreateTable
CREATE TABLE "OperationLeadLink" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "token" TEXT NOT NULL,
    "operationLeadName" TEXT NOT NULL,
    "cabangHub" TEXT NOT NULL,
    "driverType" TEXT NOT NULL,
    "selectedModuleIds" TEXT,
    "selectedModuleTitles" TEXT,
    "targetDriverName" TEXT,
    "targetDriverHp" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" TEXT NOT NULL DEFAULT 'Active',
    "submissionCount" INTEGER NOT NULL DEFAULT 0
);

-- CreateIndex
CREATE UNIQUE INDEX "User_username_key" ON "User"("username");

-- CreateIndex
CREATE UNIQUE INDEX "Session_token_key" ON "Session"("token");

-- CreateIndex
CREATE UNIQUE INDEX "DriverSubmission_refCode_key" ON "DriverSubmission"("refCode");

-- CreateIndex
CREATE UNIQUE INDEX "DriverSubmission_nikKtp_key" ON "DriverSubmission"("nikKtp");

-- CreateIndex
CREATE UNIQUE INDEX "OperationLeadLink_token_key" ON "OperationLeadLink"("token");
