import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ContactMessage, Profile } from '../models/profile.models';

@Injectable({ providedIn: 'root' })
export class ProfileService {
  constructor(private readonly http: HttpClient) {}

  getProfile(): Observable<Profile> {
    return this.http.get<Profile>('/api/profile');
  }

  updateProfile(profile: Profile, token: string): Observable<Profile> {
    return this.http.put<Profile>('/api/profile', profile, {
      headers: this.withAuth(token),
    });
  }

  getMessages(token: string): Observable<ContactMessage[]> {
    return this.http.get<ContactMessage[]>('/api/profile/messages', {
      headers: this.withAuth(token),
    });
  }

  private withAuth(token: string): HttpHeaders {
    return new HttpHeaders({ Authorization: `Bearer ${token}` });
  }
}
