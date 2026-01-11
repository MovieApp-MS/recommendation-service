import { Module } from '@nestjs/common';
import { RecommendationController } from './recommendation.controller';
import { RecommendationService } from '../domain/services/recommendation.service';
import { HttpApiServices } from '../common/httpService/httpApiService';
import { HttpModule } from '@nestjs/axios';

@Module({
  controllers: [RecommendationController],
  providers: [RecommendationService, HttpApiServices],
  imports: [HttpModule],
})
export class RecommendationModule {}
