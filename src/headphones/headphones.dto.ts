import { IsString, IsNumber } from "class-validator";



export class HeadphonesDto {
    @IsString()
    name:string

    @IsString()
    brand: string;

    @IsNumber()
    actualprice: number;

    @IsNumber()
    offerprice: number;

    @IsNumber()
    stock: number;

    @IsString()
    description: string;

    @IsString()
    image: string;
}

