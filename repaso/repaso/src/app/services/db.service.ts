import {HttpClient} from "@angular/common/http";
import { inject, Service } from '@angular/core';
import type {Observable} from "rxjs";

import {environment} from "../../environments/environment";
import {apiDradonBallResponse} from "../pages/models/db.models";

@Service()
export class DbService {
  private readonly httpClient: HttpClient = inject(HttpClient);

  getDragonBallMaterials(): Observable<apiDradonBallResponse> {
    return this.httpClient.get<apiDradonBallResponse>(
      environment.URLBase + '/characters?limit=10&page=1',
    );
  }
}
