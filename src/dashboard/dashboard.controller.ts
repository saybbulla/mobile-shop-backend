import { Controller,Get,UseGuards } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard.guard';
import { AdminGuard } from 'src/auth/guards/admin.guard';
@Controller()
export class DashboardController {
    constructor(private dashboardService: DashboardService){}

@UseGuards(JwtAuthGuard, AdminGuard)
@Get('dashboard-counts')
getDashboardCounts() {
    return this.dashboardService.getDashboardCounts();
}
}
