import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { CreateCollectionDto } from './dto/create-collection.dto';
import { UpdateCollectionDto } from './dto/update-collection.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CollectionsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createDto: CreateCollectionDto) {
    const existing = await this.prisma.collection.findUnique({
      where: { nama: createDto.nama },
    });

    if (existing) {
      throw new ConflictException(
        `Koleksi dengan nama "${createDto.nama}" sudah ada di Vaultify`,
      );
    }

    return this.prisma.collection.create({
      data: {
        nama: createDto.nama,
        kategori: createDto.kategori,
        kondisi: createDto.kondisi,
        harga: createDto.harga,
        tanggalBeli:
          createDto.tanggalBeli || new Date().toISOString().split('T')[0],
        isRare: createDto.isRare ?? false,
      },
    });
  }

  async findAll(kategori?: string) {
    return this.prisma.collection.findMany({
      where: kategori ? { kategori } : undefined,
      orderBy: { id: 'desc' },
    });
  }

  async getStats() {
    const totalItems = await this.prisma.collection.count();
    const aggregate = await this.prisma.collection.aggregate({
      _sum: { harga: true },
    });

    return {
      totalItems,
      totalValue: aggregate._sum.harga || 0,
    };
  }

  async findOne(id: number) {
    const item = await this.prisma.collection.findUnique({
      where: { id },
    });

    if (!item) {
      throw new NotFoundException(`Koleksi dengan ID #${id} tidak ditemukan`);
    }
    return item;
  }

  async update(id: number, updateDto: UpdateCollectionDto) {
    await this.findOne(id);
    return this.prisma.collection.update({
      where: { id },
      data: updateDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.prisma.collection.delete({
      where: { id },
    });
    return { message: `Koleksi dengan ID #${id} berhasil dihapus` };
  }
}