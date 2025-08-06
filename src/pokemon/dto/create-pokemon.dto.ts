import { IsInt, IsPositive, IsString, Min, MinLength } from 'class-validator';

export class CreatePokemonDto {
  @IsString({ message: 'El nombre debe ser una cadena de texto' })
  @MinLength(1, { message: 'El nombre debe tener al menos 1 carácter' })
  name: string;

  @IsInt({ message: 'El número debe ser un entero' })
  @Min(1, { message: 'El número debe ser mayor o igual a 1' })
  @IsPositive({ message: 'El número debe ser positivo' })
  no: number;
}
