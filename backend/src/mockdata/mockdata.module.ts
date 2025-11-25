import { Module } from '@nestjs/common';
import { MockDataController } from './mockdata.controller';
import { MockDataService } from './mockdata.service';
import { MockDataRepository } from './mockdata.repository';

@Module({
    controllers: [MockDataController],
    providers: [MockDataService, MockDataRepository],
})
export class MockDataModule { }
