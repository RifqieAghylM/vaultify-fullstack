import { IsString, MinLength, MaxLength } from 'class-validator';

export class ParseCollectionDto {
  @IsString({ message: 'Teks deskripsi harus berupa string' })
  @MinLength(5, { message: 'Deskripsi minimal 5 karakter' })
  @MaxLength(500, { message: 'Deskripsi maksimal 500 karakter' })
  text: string;
}