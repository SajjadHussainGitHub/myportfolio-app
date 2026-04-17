import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ContactPayload } from '../models/profile.models';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  private readonly apiUrl = '/api/contact';

  constructor(private readonly http: HttpClient) {}

  sendMessage(payload: ContactPayload): Observable<unknown> {
    return this.http.post(this.apiUrl, payload);
  }
}
