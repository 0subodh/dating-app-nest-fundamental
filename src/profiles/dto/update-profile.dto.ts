import { IsString, Length } from 'class-validator';

export class UpdateProfileDto {
  @IsString()
  @Length(3, 15)
  name: string;

  @IsString()
  description: string;
}
