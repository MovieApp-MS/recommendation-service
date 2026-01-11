import { Controller } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';
import { RecommendationService } from '../domain/services/recommendation.service';
import { MovieDto } from '../application/dto/movie.dto';

export const FIND_RECOMMENDATION = 'FIND_RECOMMENDATION';

@Controller()
export class RecommendationController {
  constructor(private readonly recommendationService: RecommendationService) {}

  @MessagePattern(FIND_RECOMMENDATION)
  async findAll(@Payload() payload: MovieDto[]) {
    const listTitles = payload.map((movie) => movie.title);
    const recommended = await this.recommendationService.findAll(listTitles);
    return recommended;
  }
}
