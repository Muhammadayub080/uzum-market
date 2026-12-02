import { Test } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  let controller: AuthController;
  const authService = {
    register: jest.fn(),
    login: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const moduleRef = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: authService }],
    }).compile();
    controller = moduleRef.get(AuthController);
  });

  it('register -> AuthService.register ni chaqiradi', async () => {
    const dto = {
      fullName: 'Ali',
      email: 'ali@uzum.uz',
      password: 'secret123',
    };
    const response = { accessToken: 'token', user: { id: 1 } };
    authService.register.mockResolvedValue(response);

    await expect(controller.register(dto)).resolves.toBe(response);
    expect(authService.register).toHaveBeenCalledWith(dto);
  });

  it('login -> AuthService.login ni chaqiradi', async () => {
    const dto = { email: 'ali@uzum.uz', password: 'secret123' };
    const response = { accessToken: 'token', user: { id: 1 } };
    authService.login.mockResolvedValue(response);

    await expect(controller.login(dto)).resolves.toBe(response);
    expect(authService.login).toHaveBeenCalledWith(dto);
  });
});
