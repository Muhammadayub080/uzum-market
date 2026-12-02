import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { QueryProductsDto } from './dto/query-products.dto';
import { Product } from './entities/product.entity';

export interface PaginatedProducts {
  data: Product[];
  total: number;
  page: number;
  limit: number;
}

/** Mahsulotlar xotirada (in-memory) saqlanadi, boshlang'ich 3 ta mahsulot bilan */
@Injectable()
export class ProductsService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Apple iPhone 15 128GB',
      description: 'A16 Bionic, 6.1" Super Retina XDR',
      price: 11999000,
      category: 'Smartfonlar',
      stock: 12,
      image: 'https://images.uzum.uz/iphone15.jpg',
      rating: 4.9,
      createdAt: new Date('2026-01-10'),
    },
    {
      id: 2,
      name: 'Xiaomi Redmi Note 13',
      description: '8/256 GB, 108 MP kamera',
      price: 2899000,
      category: 'Smartfonlar',
      stock: 40,
      image: 'https://images.uzum.uz/redmi13.jpg',
      rating: 4.7,
      createdAt: new Date('2026-02-05'),
    },
    {
      id: 3,
      name: 'Artel Kir yuvish mashinasi 6kg',
      description: 'Avtomatik, 1000 ayl/min',
      price: 3450000,
      category: 'Maishiy texnika',
      stock: 7,
      image: 'https://images.uzum.uz/artel-wm.jpg',
      rating: 4.6,
      createdAt: new Date('2026-03-01'),
    },
  ];
  private nextId = 4;

  findAll(query: QueryProductsDto = {}): PaginatedProducts {
    const { search, category, page = 1, limit = 10 } = query;
    let items = this.products;
    if (search) {
      const s = search.toLowerCase();
      items = items.filter((p) => p.name.toLowerCase().includes(s));
    }
    if (category) {
      items = items.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase(),
      );
    }
    const start = (page - 1) * limit;
    return {
      data: items.slice(start, start + limit),
      total: items.length,
      page,
      limit,
    };
  }

  findOne(id: number): Product {
    const product = this.products.find((p) => p.id === id);
    if (!product) {
      throw new NotFoundException(`ID=${id} bo'lgan mahsulot topilmadi`);
    }
    return product;
  }

  create(dto: CreateProductDto, sellerId?: number): Product {
    const product: Product = {
      id: this.nextId++,
      ...dto,
      rating: 0,
      sellerId,
      createdAt: new Date(),
    };
    this.products.push(product);
    return product;
  }
}
