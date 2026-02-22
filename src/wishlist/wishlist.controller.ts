import { Controller,Get,Post,Body,Req,UseGuards } from '@nestjs/common';
import { WishlistService } from './wishlist.service';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard.guard';

@UseGuards(JwtAuthGuard)
@Controller('wishlist')
export class WishlistController {
    constructor(private wishlistService: WishlistService) {}

  @Post()
  add(@Req() req, @Body() body) {
    return this.wishlistService.toggle(req.user.id, body.productId);
  }

  @Get()
  getUserWishlist(@Req() req) {
    return this.wishlistService.getByUser(req.user.id);
  }

}
