import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RecommendationModule } from './controllers/recommendation.module';

@Module({
  imports: [RecommendationModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
