import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';

describe('ProductsController', () => {
  let controller: ProductsController;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [
        ProductsService,
        JwtAuthGuard,
        { provide: JwtService, useValue: new JwtService({ secret: 'test' }) },
      ],
    }).compile();
    controller = moduleRef.get(ProductsController);
  });

  it('GET /products -> mahsulotlar ro`yxati', () => {
    expect(controller.findAll({}).total).toBe(3);
  });

  it('GET /products/:id -> bitta mahsulot', () => {
    expect(controller.findOne(1).id).toBe(1);
  });

  it('POST /products -> mahsulot yaratadi va sellerId ni tokendan oladi', () => {
    const dto = {
      name: 'Test',
      description: 'desc',
      price: 1000,
      category: 'Test',
      stock: 1,
    };
    const created = controller.create(dto, { user: { sub: 5 } });
    expect(created).toMatchObject({ ...dto, sellerId: 5 });
    expect(controller.findOne(created.id)).toBe(created);
  });
});
