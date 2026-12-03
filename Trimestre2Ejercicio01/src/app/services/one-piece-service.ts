import {HttpClient} from "@angular/common/http";
import {inject, Service} from '@angular/core';
import type {Observable} from "rxjs";

import {environment} from "../../environments/environment";
import type {apiResponseByAllSeasons, Season} from "../models/byAllSeasons.models";

@Service()
export class OnePieceService {
  private readonly httpClient: HttpClient = inject(HttpClient);

  getByAllSeasons(): Observable<Season[]> {
    return this.httpClient.get<Season[]>(
      environment.URL + '/seasons'
    );
  }

  getEpisodeBySeason(seasonId: string, page: number): Observable<apiResponseByAllSeasons> {
    return this.httpClient.get<apiResponseByAllSeasons>(
      environment.URL + '/seasons/' + seasonId + '?page=' + page,
    );
  }
}
