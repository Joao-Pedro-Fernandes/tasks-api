import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class CreateTaskDto {
  @ApiProperty({ example: 'Estudar NestJS' })
  @IsString()
  titulo: string;

  @ApiProperty({ example: 'Aprender Prisma + Swagger', required: false })
  @IsString()
  @IsOptional()
  descricao?: string;
} 