import { Controller, Get, Put, Body, Param } from '@nestjs/common';
import { UserPreferencesService } from './user-preferences.service';

@Controller('user-preferences')
export class UserPreferencesController {
    constructor(private readonly userPreferencesService: UserPreferencesService) { }

    @Get(':userId')
    async getUserPreferences(@Param('userId') userId: string) {
        return this.userPreferencesService.getUserPreferences(userId);
    }

    @Put(':userId')
    async updateUserPreferences(
        @Param('userId') userId: string,
        @Body() data: { favoriteTeam?: string; commentaryStyle?: string }
    ) {
        return this.userPreferencesService.updateUserPreferences(userId, data);
    }

    @Get()
    async getAllPreferences() {
        return this.userPreferencesService.getAllPreferences();
    }
}
