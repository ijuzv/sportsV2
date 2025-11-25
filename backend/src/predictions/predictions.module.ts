import { Module } from '@nestjs/common';
import { PredictionsController } from './predictions.controller';
import { PredictionsService } from './predictions.service';
import { PredictionsRepository } from './predictions.repository';

@Module({
    controllers: [PredictionsController],
    providers: [PredictionsService, PredictionsRepository],
    exports: [PredictionsService],
})
export class PredictionsModule { }
