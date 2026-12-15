import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProdutoDto } from './dto/create-produto.dto';

// Tem só id e o nome da categoria, igual o tipo Categoria
const incluirCategoria = { categoria: { select: { id: true, nome: true } } };

@Injectable()
export class ProdutosService {
  constructor(private prisma: PrismaService) {}

  listar() {
    return this.prisma.produto.findMany({
      orderBy: { nome: 'asc' },
      include: incluirCategoria,
    });
  }

  async buscarUm(id: number) {
    const produto = await this.prisma.produto.findUnique({
      where: { id },
      include: incluirCategoria,
    });
    if (!produto) {
      throw new NotFoundException(`Produto ${id} não encontrado`); // erro 404
    }
    return produto;
  }

  async criar(dados: CreateProdutoDto) {
    const categoria = await this.prisma.categoria.findUnique({
      where: { id: dados.categoriaId },
    });
    if (!categoria) {
      throw new NotFoundException(
        `Categoria ${dados.categoriaId} não encontrada`,
      ); // erro 404
    }
    return this.prisma.produto.create({
      data: dados,
      include: incluirCategoria,
    });
  }

  async remover(id: number) {
    await this.buscarUm(id); // erro 404 se não existir
    const total = await this.prisma.movimentacao.count({
      where: { produtoId: id },
    });
    if (total > 0) {
      throw new ConflictException(
        'Produto possui movimentações registradas e não pode ser removido',
      ); // erro 409
    }
    return this.prisma.produto.delete({ where: { id } });
  }
}