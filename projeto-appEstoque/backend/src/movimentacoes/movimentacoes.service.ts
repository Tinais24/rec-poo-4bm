import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateMovimentacaoDto } from './dto/create-movimentacao.dto';

// Produto com a categoria id e nome, como o tipo Movimentacao do front
const incluirProduto = {
  produto: {
    include: { categoria: { select: { id: true, nome: true } } },
  },
};

@Injectable()
export class MovimentacoesService {
  constructor(private prisma: PrismaService) {}

  listar() {
    return this.prisma.movimentacao.findMany({
      orderBy: { criadoEm: 'desc' }, // vai ir da mais recente para a mais antiga
      include: incluirProduto,
    });
  }

  criar(dados: CreateMovimentacaoDto) {
    // $transaction: se qualquer passo lançar erro, NADA fica gravado, vai ter rollback
    return this.prisma.$transaction(async (tx) => {
      const produto = await tx.produto.findUnique({
        where: { id: dados.produtoId },
      });
      if (!produto) {
        throw new NotFoundException(`Produto ${dados.produtoId} não encontrado`); // erro404
      }

      if (dados.tipo === 'SAIDA' && dados.quantidade > produto.quantidade) {
        throw new BadRequestException(
          `Estoque insuficiente. Disponível: ${produto.quantidade}, solicitado: ${dados.quantidade}`,
        ); // erri 400
      }

      await tx.produto.update({
        where: { id: dados.produtoId },
        data: {
          quantidade:
            dados.tipo === 'ENTRADA'
              ? { increment: dados.quantidade }
              : { decrement: dados.quantidade },
        },
      });

      return tx.movimentacao.create({
        data: dados,
        include: incluirProduto,
      });
    });
  }
}