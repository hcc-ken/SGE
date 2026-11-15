import {HttpClient} from "@angular/common/http";
import {inject, Service} from '@angular/core';
import type {Observable} from "rxjs";

import {environment} from "../../environments/environment";
import type {apiZeldaResponse} from "../models/zelda.models";

@Service()
export class ZeldaService {
  private readonly httpClient: HttpClient = inject(HttpClient);

  getZeldaMaterials(): Observable<apiZeldaResponse> {
    return this.httpClient.get<apiZeldaResponse> (
      environment.URLBase + '/materials',
    );
  }
}
