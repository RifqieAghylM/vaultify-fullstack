-- CreateTable
CREATE TABLE "Collection" (
    "id" SERIAL NOT NULL,
    "nama" TEXT NOT NULL,
    "kategori" TEXT NOT NULL,
    "kondisi" TEXT NOT NULL,
    "harga" INTEGER NOT NULL,
    "tanggalBeli" TEXT NOT NULL,
    "isRare" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Collection_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Collection_nama_key" ON "Collection"("nama");
