import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

@Injectable()
export class HttpAuthInterceptor implements HttpInterceptor {

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Si la request va dirigida al newsApi
    if (req.url.startsWith(environment.newsApi.baseUrl)) {
      const cloned = req.clone({
        setHeaders: {
          'X-Api-Key': environment.newsApi.apiKey
        }
      });
      return next.handle(cloned);
    }

    // Si no es al newsApi, dejar la request tal cual ( ya q usamos 2 apis)
    return next.handle(req);
  }
}