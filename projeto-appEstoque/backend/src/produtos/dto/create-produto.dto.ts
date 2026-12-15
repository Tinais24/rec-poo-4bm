import { ApiProperty } from '@nestjs/swagger';
import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  Min,
  MinLength,
} from 'class-validator';

export class CreateProdutoDto {
  @ApiProperty({ example: 'Suco de Uva' })
  @IsString({ message: 'O nome deve ser um texto' })
  @IsNotEmpty({ message: 'Nome obrigatório' })
  @MinLength(2, { message: 'O nome precisa ter no mínímo 2 letras' })
  nome!: string;

  @ApiProperty({ example: 6.0 })
  @IsNumber({}, { message: 'O preço é obrigatório e deve ser um número' })
  @IsPositive({ message: 'O preço tem que ser maior que zero' })
  preco!: number;

  @ApiProperty({ example: 10 })
  @IsInt({ message: 'A quantidade é obrigatória e ter ser um número inteiro' })
  @Min(0, { message: 'A quantidade deve ser maior ou igual a zero' })
  quantidade!: number;

  @ApiProperty({ example: 1 })
  @IsInt({ message: 'A categoria é obrigatória e deve ser um número inteiro' })
  categoriaId!: number;
}