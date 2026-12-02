import { NotFoundException } from '@nestjs/common';
import { ProductsService } from './products.service';

describe('ProductsService', () => {
  let service: ProductsService;

  beforeEach(() => {
    service = new ProductsService();
  });

  describe('findAll (Get Products)', () => {
    it('barcha mahsulotlarni qaytaradi', () => {
      const res = service.findAll();
      expect(res.total).toBe(3);
      expect(res.data).toHaveLength(3);
      expect(res).toMatchObject({ page: 1, limit: 10 });
    });

    it("nomi bo'yicha qidiradi (search)", () => {
      const res = service.findAll({ search: 'iphone' });
      expect(res.total).toBe(1);
      expect(res.data[0].name).toContain('iPhone');
    });

    it("kategoriya bo'yicha filtrlaydi", () => {
      const res = service.findAll({ category: 'smartfonlar' });
      expect(res.total).toBe(2);
      expect(res.data.every((p) => p.category === 'Smartfonlar')).toBe(true);
    });

    it('sahifalaydi (page, limit)', () => {
      const res = service.findAll({ page: 2, limit: 2 });
      expect(res.total).toBe(3);
      expect(res.data).toHaveLength(1);
      expect(res.data[0].id).toBe(3);
    });
  });

  describe('findOne (Get ProductById)', () => {
    it("ID bo'yicha mahsulotni qaytaradi", () => {
      expect(service.findOne(2).name).toBe('Xiaomi Redmi Note 13');
    });

    it("mavjud bo'lmagan ID uchun NotFoundException", () => {
      expect(() => service.findOne(999)).toThrow(NotFoundException);
    });
  });

  describe('create (Post Product)', () => {
    it("yangi mahsulot qo'shadi va unga ID beradi", () => {
      const dto = {
        name: 'Samsung Galaxy A55',
        description: '8/256 GB',
        price: 4999000,
        category: 'Smartfonlar',
        stock: 25,
      };

      const created = service.create(dto, 1);

      expect(created).toMatchObject({ ...dto, id: 4, rating: 0, sellerId: 1 });
      expect(created.createdAt).toBeInstanceOf(Date);
      expect(service.findOne(4)).toBe(created);
      expect(service.findAll().total).toBe(4);
    });
  });
});
