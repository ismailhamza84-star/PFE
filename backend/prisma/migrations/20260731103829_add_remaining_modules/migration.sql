-- CreateEnum
CREATE TYPE "SpecialiteOperateur" AS ENUM ('DEBIT', 'USINAGE', 'ASSEMBLAGE', 'SOUDURE', 'QUALITE', 'POLYVALENT');

-- CreateEnum
CREATE TYPE "StatutMachine" AS ENUM ('OPERATIONNELLE', 'MAINTENANCE', 'PANNE', 'ARRETEE');

-- CreateEnum
CREATE TYPE "PrioriteOF" AS ENUM ('BASSE', 'NORMALE', 'HAUTE', 'URGENTE');

-- CreateEnum
CREATE TYPE "StatutOF" AS ENUM ('PLANIFIE', 'EN_COURS', 'TERMINE', 'BLOQUE', 'VALIDE', 'EXPEDIE', 'ANNULE');

-- CreateEnum
CREATE TYPE "TypeOperation" AS ENUM ('DEBIT', 'USINAGE', 'ASSEMBLAGE', 'SOUDURE', 'CONTROLE_QUALITE');

-- CreateEnum
CREATE TYPE "StatutOperation" AS ENUM ('PLANIFIEE', 'EN_COURS', 'TERMINEE', 'BLOQUEE', 'ANNULEE');

-- CreateEnum
CREATE TYPE "ResultatQualite" AS ENUM ('CONFORME', 'NON_CONFORME', 'A_REPRENDRE');

-- CreateEnum
CREATE TYPE "StatutNonConformite" AS ENUM ('OUVERTE', 'EN_COURS', 'CLOTUREE');

-- CreateEnum
CREATE TYPE "CategorieMatiere" AS ENUM ('IPE', 'HEA', 'HEB', 'UPN', 'CORNIERE', 'TUBE', 'TOLE', 'PLAT', 'AUTRE');

-- CreateEnum
CREATE TYPE "TypeMouvementStock" AS ENUM ('ENTREE', 'SORTIE', 'AJUSTEMENT');

-- CreateEnum
CREATE TYPE "StatutProduitFini" AS ENUM ('EN_STOCK', 'RESERVE', 'EXPEDIE', 'REBUT');

-- CreateEnum
CREATE TYPE "StatutLivraison" AS ENUM ('BROUILLON', 'VALIDEE', 'ANNULEE');

-- CreateEnum
CREATE TYPE "ActionTrace" AS ENUM ('CREATE_CLIENT', 'CREATE_PROJECT', 'CREATE_OF', 'UPDATE_OF_STATUS', 'START_OPERATION', 'FINISH_OPERATION', 'QUALITY_CONTROL', 'STOCK_IN', 'STOCK_OUT', 'DELIVERY_VALIDATED');

-- CreateTable
CREATE TABLE "Operateur" (
    "id" SERIAL NOT NULL,
    "matricule" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "prenom" TEXT,
    "telephone" TEXT,
    "email" TEXT,
    "specialite" "SpecialiteOperateur" NOT NULL DEFAULT 'POLYVALENT',
    "actif" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Operateur_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Machine" (
    "id" SERIAL NOT NULL,
    "code" TEXT NOT NULL,
    "nom" TEXT NOT NULL,
    "type" TEXT,
    "statut" "StatutMachine" NOT NULL DEFAULT 'OPERATIONNELLE',
    "dateDerniereMaintenance" TIMESTAMP(3),
    "dateProchaineMaintenance" TIMESTAMP(3),
    "actif" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Machine_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OrdreFabrication" (
    "id" SERIAL NOT NULL,
    "numero" TEXT NOT NULL,
    "designation" TEXT NOT NULL,
    "description" TEXT,
    "quantite" INTEGER NOT NULL DEFAULT 1,
    "priorite" "PrioriteOF" NOT NULL DEFAULT 'NORMALE',
    "statut" "StatutOF" NOT NULL DEFAULT 'PLANIFIE',
    "avancement" INTEGER NOT NULL DEFAULT 0,
    "dateDebutPrevue" TIMESTAMP(3),
    "dateFinPrevue" TIMESTAMP(3),
    "dateDebutReelle" TIMESTAMP(3),
    "dateFinReelle" TIMESTAMP(3),
    "projetId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "OrdreFabrication_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OperationProduction" (
    "id" SERIAL NOT NULL,
    "type" "TypeOperation" NOT NULL,
    "statut" "StatutOperation" NOT NULL DEFAULT 'PLANIFIEE',
    "ordre" INTEGER,
    "description" TEXT,
    "dureeEstimee" DOUBLE PRECISION,
    "dureeReelle" DOUBLE PRECISION,
    "dateDebutPrevue" TIMESTAMP(3),
    "dateFinPrevue" TIMESTAMP(3),
    "dateDebutReelle" TIMESTAMP(3),
    "dateFinReelle" TIMESTAMP(3),
    "ordreFabricationId" INTEGER NOT NULL,
    "operateurId" INTEGER,
    "machineId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "OperationProduction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ControleQualite" (
    "id" SERIAL NOT NULL,
    "resultat" "ResultatQualite" NOT NULL,
    "remarques" TEXT,
    "dateControle" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "operationId" INTEGER NOT NULL,
    "controleurId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ControleQualite_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NonConformite" (
    "id" SERIAL NOT NULL,
    "description" TEXT NOT NULL,
    "gravite" TEXT,
    "actionCorrective" TEXT,
    "statut" "StatutNonConformite" NOT NULL DEFAULT 'OUVERTE',
    "controleQualiteId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "NonConformite_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MatierePremiere" (
    "id" SERIAL NOT NULL,
    "reference" TEXT NOT NULL,
    "designation" TEXT NOT NULL,
    "categorie" "CategorieMatiere" NOT NULL DEFAULT 'AUTRE',
    "unite" TEXT NOT NULL DEFAULT 'kg',
    "stockActuel" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "seuilMin" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "emplacement" TEXT,
    "actif" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MatierePremiere_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "MouvementStock" (
    "id" SERIAL NOT NULL,
    "type" "TypeMouvementStock" NOT NULL,
    "quantite" DOUBLE PRECISION NOT NULL,
    "motif" TEXT,
    "referenceDocument" TEXT,
    "fournisseur" TEXT,
    "matiereId" INTEGER NOT NULL,
    "ordreFabricationId" INTEGER,
    "userId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "MouvementStock_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ProduitFini" (
    "id" SERIAL NOT NULL,
    "code" TEXT NOT NULL,
    "designation" TEXT NOT NULL,
    "quantite" INTEGER NOT NULL DEFAULT 1,
    "statut" "StatutProduitFini" NOT NULL DEFAULT 'EN_STOCK',
    "emplacement" TEXT,
    "ordreFabricationId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ProduitFini_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Livraison" (
    "id" SERIAL NOT NULL,
    "numero" TEXT NOT NULL,
    "dateLivraison" TIMESTAMP(3),
    "statut" "StatutLivraison" NOT NULL DEFAULT 'BROUILLON',
    "remarques" TEXT,
    "clientId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Livraison_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LivraisonProduit" (
    "livraisonId" INTEGER NOT NULL,
    "produitFiniId" INTEGER NOT NULL,
    "quantite" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "LivraisonProduit_pkey" PRIMARY KEY ("livraisonId","produitFiniId")
);

-- CreateTable
CREATE TABLE "TraceAction" (
    "id" SERIAL NOT NULL,
    "action" "ActionTrace" NOT NULL,
    "description" TEXT,
    "entityType" TEXT,
    "entityId" INTEGER,
    "userId" INTEGER,
    "projetId" INTEGER,
    "ordreFabricationId" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TraceAction_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Operateur_matricule_key" ON "Operateur"("matricule");

-- CreateIndex
CREATE UNIQUE INDEX "Machine_code_key" ON "Machine"("code");

-- CreateIndex
CREATE UNIQUE INDEX "OrdreFabrication_numero_key" ON "OrdreFabrication"("numero");

-- CreateIndex
CREATE UNIQUE INDEX "MatierePremiere_reference_key" ON "MatierePremiere"("reference");

-- CreateIndex
CREATE UNIQUE INDEX "ProduitFini_code_key" ON "ProduitFini"("code");

-- CreateIndex
CREATE UNIQUE INDEX "Livraison_numero_key" ON "Livraison"("numero");

-- AddForeignKey
ALTER TABLE "OrdreFabrication" ADD CONSTRAINT "OrdreFabrication_projetId_fkey" FOREIGN KEY ("projetId") REFERENCES "Projet"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OperationProduction" ADD CONSTRAINT "OperationProduction_ordreFabricationId_fkey" FOREIGN KEY ("ordreFabricationId") REFERENCES "OrdreFabrication"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OperationProduction" ADD CONSTRAINT "OperationProduction_operateurId_fkey" FOREIGN KEY ("operateurId") REFERENCES "Operateur"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OperationProduction" ADD CONSTRAINT "OperationProduction_machineId_fkey" FOREIGN KEY ("machineId") REFERENCES "Machine"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ControleQualite" ADD CONSTRAINT "ControleQualite_operationId_fkey" FOREIGN KEY ("operationId") REFERENCES "OperationProduction"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ControleQualite" ADD CONSTRAINT "ControleQualite_controleurId_fkey" FOREIGN KEY ("controleurId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NonConformite" ADD CONSTRAINT "NonConformite_controleQualiteId_fkey" FOREIGN KEY ("controleQualiteId") REFERENCES "ControleQualite"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MouvementStock" ADD CONSTRAINT "MouvementStock_matiereId_fkey" FOREIGN KEY ("matiereId") REFERENCES "MatierePremiere"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MouvementStock" ADD CONSTRAINT "MouvementStock_ordreFabricationId_fkey" FOREIGN KEY ("ordreFabricationId") REFERENCES "OrdreFabrication"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "MouvementStock" ADD CONSTRAINT "MouvementStock_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ProduitFini" ADD CONSTRAINT "ProduitFini_ordreFabricationId_fkey" FOREIGN KEY ("ordreFabricationId") REFERENCES "OrdreFabrication"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Livraison" ADD CONSTRAINT "Livraison_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Client"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LivraisonProduit" ADD CONSTRAINT "LivraisonProduit_livraisonId_fkey" FOREIGN KEY ("livraisonId") REFERENCES "Livraison"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LivraisonProduit" ADD CONSTRAINT "LivraisonProduit_produitFiniId_fkey" FOREIGN KEY ("produitFiniId") REFERENCES "ProduitFini"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TraceAction" ADD CONSTRAINT "TraceAction_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TraceAction" ADD CONSTRAINT "TraceAction_projetId_fkey" FOREIGN KEY ("projetId") REFERENCES "Projet"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TraceAction" ADD CONSTRAINT "TraceAction_ordreFabricationId_fkey" FOREIGN KEY ("ordreFabricationId") REFERENCES "OrdreFabrication"("id") ON DELETE SET NULL ON UPDATE CASCADE;
