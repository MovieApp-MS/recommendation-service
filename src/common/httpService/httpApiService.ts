import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom, map } from 'rxjs';

@Injectable()
export class HttpApiServices {
  constructor(private readonly httpService: HttpService) {}

  async requestUrl<T>(url: string): Promise<T> {
    try {
      const response$ = this.httpService.get<T>(url).pipe(
        map((res) => {
          // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-member-access
          return res.data;
        }),
      );

      // eslint-disable-next-line @typescript-eslint/no-unsafe-return
      return await firstValueFrom(response$);
    } catch (error) {
      throw new HttpException(error, HttpStatus.BAD_REQUEST);
    }
  }

  async postUrl<T>(url: string, body: any): Promise<T> {
    try {
      const response$ = this.httpService.post<T>(url, body).pipe(
        map((res) => {
          console.log('res', res);
          return res.data;
        }),
      );
      return await firstValueFrom(response$);
    } catch (error) {
      throw new HttpException(error, HttpStatus.BAD_REQUEST);
    }
  }
}
