import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AiModule } from './ai/ai.module';
import { MockDataModule } from './mockdata/mockdata.module';
import { PlayersModule } from './players/players.module';
import { PrismaModule } from './prisma/prisma.module';
import { SocialSentimentModule } from './social-sentiment/social-sentiment.module';
import { PredictionsModule } from './predictions/predictions.module';
import { UserPreferencesModule } from './user-preferences/user-preferences.module';
import { MatchModule } from './match/match.module';
import { AuthModule } from './auth/auth.module';
import { MultimediaModule } from './multimedia/multimedia.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    PrismaModule,
    AiModule,
    MockDataModule,
    PlayersModule,
    SocialSentimentModule,
    PredictionsModule,
    UserPreferencesModule,
    MatchModule,
    AuthModule,
    MultimediaModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
