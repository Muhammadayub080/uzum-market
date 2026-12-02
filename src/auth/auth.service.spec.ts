import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test } from '@nestjs/testing';
import { UsersService } from '../users/users.service';
import { AuthService } from './auth.service';

describe('AuthService', () => {
  let service: AuthService;
  let jwt: JwtService;

  const dto = {
    fullName: 'Ali Valiyev',
    email: 'Ali@Uzum.uz',
    password: 'secret123',
  };

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        AuthService,
        UsersService,
        {
          provide: JwtService,
          useValue: new JwtService({ secret: 'test-secret' }),
        },
      ],
    }).compile();

    service = moduleRef.get(AuthService);
    jwt = moduleRef.get(JwtService);
  });

  describe('register', () => {
    it("yangi foydalanuvchini ro'yxatdan o'tkazadi va token qaytaradi", async () => {
      const res = await service.register(dto);

      expect(res.accessToken).toEqual(expect.any(String));
      expect(res.user).toMatchObject({
        id: 1,
        fullName: 'Ali Valiyev',
        email: 'ali@uzum.uz',
      });
      expect(res.user).not.toHaveProperty('password');
      expect(jwt.verify(res.accessToken)).toMatchObject({
        sub: 1,
        email: 'ali@uzum.uz',
      });
    });

    it('band email bilan ConflictException tashlaydi', async () => {
      await service.register(dto);
      await expect(
        service.register({ ...dto, email: 'ali@uzum.uz' }),
      ).rejects.toBeInstanceOf(ConflictException);
    });
  });

  describe('login', () => {
    beforeEach(() => service.register(dto));

    it("to'g'ri email/parol bilan token qaytaradi", async () => {
      const res = await service.login({
        email: 'ali@uzum.uz',
        password: 'secret123',
      });
      expect(res.accessToken).toEqual(expect.any(String));
      expect(res.user.email).toBe('ali@uzum.uz');
    });

    it("noto'g'ri parol bilan UnauthorizedException tashlaydi", async () => {
      await expect(
        service.login({ email: 'ali@uzum.uz', password: 'wrongpass' }),
      ).rejects.toBeInstanceOf(UnauthorizedException);
    });

    it('mavjud emas email bilan UnauthorizedException tashlaydi', async () => {
      await expect(
        service.login({ email: 'yoq@uzum.uz', password: 'secret123' }),
      ).rejects.toBeInstanceOf(UnauthorizedException);
    });
  });
});
