import { Injectable } from '@nestjs/common';
import { UserPreferencesRepository } from './user-preferences.repository';

@Injectable()
export class UserPreferencesService {
    constructor(private readonly userPreferencesRepository: UserPreferencesRepository) { }

    async getUserPreferences(userId: string) {
        const preferences = await this.userPreferencesRepository.findByUserId(userId);

        // Return default preferences if none exist
        if (!preferences) {
            return {
                userId,
                favoriteTeam: null,
                commentaryStyle: 'technical',
            };
        }

        return preferences;
    }

    async updateUserPreferences(userId: string, data: { favoriteTeam?: string; commentaryStyle?: string }) {
        return this.userPreferencesRepository.upsert(userId, data);
    }

    async getAllPreferences() {
        return this.userPreferencesRepository.findAll();
    }
}
