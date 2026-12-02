import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { JwtAuthGuard } from './jwt-auth.guard';

describe('JwtAuthGuard', () => {
  const jwt = new JwtService({ secret: 'test-secret' });
  const guard = new JwtAuthGuard(jwt);

  const contextWith = (authorization?: string) => {
    const request: Record<string, any> = { headers: { authorization } };
    const ctx = {
      switchToHttp: () => ({ getRequest: () => request }),
    } as unknown as ExecutionContext;
    return { ctx, request };
  };

  it("yaroqli token bilan o'tkazadi va req.user ni o'rnatadi", () => {
    const token = jwt.sign({ sub: 7, email: 'a@b.uz' });
    const { ctx, request } = contextWith(`Bearer ${token}`);

    expect(guard.canActivate(ctx)).toBe(true);
    expect(request.user).toMatchObject({ sub: 7, email: 'a@b.uz' });
  });

  it("token bo'lmasa 401", () => {
    expect(() => guard.canActivate(contextWith().ctx)).toThrow(
      UnauthorizedException,
    );
  });

  it('yaroqsiz token bilan 401', () => {
    expect(() =>
      guard.canActivate(contextWith('Bearer abc.def.ghi').ctx),
    ).toThrow(UnauthorizedException);
  });
});
