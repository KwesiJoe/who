import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsStrongPassword } from "class-validator";

export class CreateAuthDto {
    @ApiProperty()
    @IsEmail()
    email: string;

    @ApiProperty()
    password: string;
}
