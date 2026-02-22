import { IsNotEmpty, IsNumber, IsString } from "class-validator"


export class accessoriesDto {
    @IsString()
    @IsNotEmpty()
    name: string

    @IsString()
    brand: string

    @IsNumber()
    actualprice: number

    @IsNumber()
    offerprice: number

    @IsNumber()
    stock: number

    @IsString()
    description: string

    @IsString()
    image: string
}