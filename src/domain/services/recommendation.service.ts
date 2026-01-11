import { Injectable } from '@nestjs/common';
import { HttpApiServices } from '../../common/httpService/httpApiService';

@Injectable()
export class RecommendationService {
  constructor(private readonly apiService: HttpApiServices) {}

  async findAll(movieList: string[]) {
    const url = 'https://n8n-9ncn.onrender.com/webhook/recommendation';
    const recomm = await this.apiService.postUrl(url, movieList);
    return recomm;
  }
}
