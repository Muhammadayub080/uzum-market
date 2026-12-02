import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class Product {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Samsung Galaxy A55' })
  name: string;

  @ApiProperty({ example: '8/256 GB, AMOLED ekran' })
  description: string;

  @ApiProperty({ example: 4999000, description: "Narx (so'm)" })
  price: number;

  @ApiProperty({ example: 'Smartfonlar' })
  category: string;

  @ApiProperty({ example: 25 })
  stock: number;

  @ApiPropertyOptional({ example: 'https://images.uzum.uz/example.jpg' })
  image?: string;

  @ApiProperty({ example: 4.8 })
  rating: number;

  @ApiPropertyOptional({
    example: 1,
    description: "Mahsulotni qo'shgan foydalanuvchi ID si",
  })
  sellerId?: number;

  @ApiProperty()
  createdAt: Date;
}
