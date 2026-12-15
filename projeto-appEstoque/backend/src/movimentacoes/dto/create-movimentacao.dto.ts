import { ApiProperty } from '@nestjs/swagger';
import { TipoMovimentacao } from '@prisma/client';
import { IsEnum, IsInt, IsPositive } from 'class-validator';

export class CreateMovimentacaoDto {
  @ApiProperty({ example: 1 })
  @IsInt({ message: 'O produto é obrigatório e tem que ser um número inteiro' })
  produtoId!: number;

  @ApiProperty({ enum: TipoMovimentacao, example: 'ENTRADA' })
  @IsEnum(TipoMovimentacao, { message: 'O tipo deve ser ENTRADA ou SAIDA' })
  tipo!: TipoMovimentacao;

  @ApiProperty({ example: 10 })
  @IsInt({ message: 'A quantidade é obrigatória e ter que ser um número inteiro' })
  @IsPositive({ message: 'A quantidade deve ser maior que zero' })
  quantidade!: number;
}