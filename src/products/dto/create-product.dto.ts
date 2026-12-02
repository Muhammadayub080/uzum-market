import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  IsUrl,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Samsung Galaxy A55' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: '8/256 GB, AMOLED ekran' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 4999000, description: "Narx (so'm)" })
  @IsPositive()
  price: number;

  @ApiProperty({ example: 'Smartfonlar' })
  @IsString()
  @IsNotEmpty()
  category: string;

  @ApiProperty({ example: 25 })
  @IsInt()
  @Min(0)
  stock: number;

  @ApiPropertyOptional({ example: 'https://images.uzum.uz/example.jpg' })
  @IsOptional()
  @IsUrl()
  image?: string;
}
