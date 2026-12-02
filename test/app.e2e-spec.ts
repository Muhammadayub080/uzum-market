import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { setupApp } from '../src/setup';

describe('Uzum Market API (e2e)', () => {
  let app: INestApplication;
  let token: string;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication();
    setupApp(app);
    await app.init();
  });

  afterAll(() => app.close());

  const user = {
    fullName: 'Ali Valiyev',
    email: 'ali@uzum.uz',
    password: 'secret123',
  };
  const product = {
    name: 'Samsung Galaxy A55',
    description: '8/256 GB',
    price: 4999000,
    category: 'Smartfonlar',
    stock: 25,
  };

  it('POST /api/auth/register -> 201', async () => {
    const res = await request(app.getHttpServer())
      .post('/api/auth/register')
      .send(user)
      .expect(201);
    expect(res.body.accessToken).toBeDefined();
    expect(res.body.user.password).toBeUndefined();
  });

  it('POST /api/auth/register (takroriy email) -> 409', () =>
    request(app.getHttpServer())
      .post('/api/auth/register')
      .send(user)
      .expect(409));

  it('POST /api/auth/register (yaroqsiz body) -> 400', () =>
    request(app.getHttpServer())
      .post('/api/auth/register')
      .send({ email: 'not-email', password: '1' })
      .expect(400));

  it('POST /api/auth/login -> 200', async () => {
    const res = await request(app.getHttpServer())
      .post('/api/auth/login')
      .send({ email: user.email, password: user.password })
      .expect(200);
    token = res.body.accessToken;
    expect(token).toBeDefined();
  });

  it("POST /api/auth/login (noto'g'ri parol) -> 401", () =>
    request(app.getHttpServer())
      .post('/api/auth/login')
      .send({ email: user.email, password: 'wrongpass' })
      .expect(401));

  it('GET /api/products -> 200', async () => {
    const res = await request(app.getHttpServer())
      .get('/api/products')
      .expect(200);
    expect(res.body.total).toBe(3);
  });

  it('GET /api/products/1 -> 200', async () => {
    const res = await request(app.getHttpServer())
      .get('/api/products/1')
      .expect(200);
    expect(res.body.id).toBe(1);
  });

  it('GET /api/products/999 -> 404', () =>
    request(app.getHttpServer()).get('/api/products/999').expect(404));

  it('POST /api/products (tokensiz) -> 401', () =>
    request(app.getHttpServer())
      .post('/api/products')
      .send(product)
      .expect(401));

  it('POST /api/products (token bilan) -> 201', async () => {
    const res = await request(app.getHttpServer())
      .post('/api/products')
      .set('Authorization', `Bearer ${token}`)
      .send(product)
      .expect(201);
    expect(res.body).toMatchObject({ ...product, id: 4, sellerId: 1 });

    const list = await request(app.getHttpServer())
      .get('/api/products')
      .expect(200);
    expect(list.body.total).toBe(4);
  });
});
