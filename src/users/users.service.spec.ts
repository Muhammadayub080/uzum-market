import { UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;

  beforeEach(() => {
    service = new UsersService();
  });

  it("foydalanuvchi yaratadi va emailni kichik harfga o'tkazadi", () => {
    const user = service.create({
      fullName: 'Ali',
      email: 'ALI@Uzum.UZ',
      password: 'hash',
    });
    expect(user).toMatchObject({ id: 1, email: 'ali@uzum.uz' });
  });

  it("email va ID bo'yicha topadi", () => {
    const user = service.create({
      fullName: 'Ali',
      email: 'ali@uzum.uz',
      password: 'hash',
    });
    expect(service.findByEmail('Ali@uzum.uz')).toBe(user);
    expect(service.findById(1)).toBe(user);
    expect(service.findByEmail('yoq@uzum.uz')).toBeUndefined();
  });
});
