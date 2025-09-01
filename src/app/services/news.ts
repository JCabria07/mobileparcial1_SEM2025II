import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NewsService {
  private baseUrl = environment.newsApi.baseUrl;
  private apiKey = environment.newsApi.apiKey;
  private topHeadlinesEndpoint = environment.newsApi.endpoints.topHeadlines;

  constructor(private http: HttpClient) {}

  getTopHeadlines(page: number = 1, pageSize: number = 50): Observable<any> {
    const headers = new HttpHeaders({
      'X-Api-Key': this.apiKey
    });

    const params = new HttpParams()
      .set('country', 'us')  // Cambia el país según necesites
      .set('page', page.toString())
      .set('pageSize', pageSize.toString());

    const url = `${this.baseUrl}${this.topHeadlinesEndpoint}`;

    return this.http.get(url, { headers, params });
  }
}
