import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { CreateText, Text } from '../models/text';
import { ApiResponse } from '../models/api-response';

@Injectable({
  providedIn: 'root'
})
export class TextService {
  private httpBaseUrl = 'http://34.31.59.185:8080/text';
  private httpsBaseUrl = 'https://noncommissioned-claudette-unremote.ngrok-free.dev/text';
  private baseUrl = this.httpsBaseUrl;

  constructor(private http: HttpClient) { }

  private headers = new HttpHeaders({
    'ngrok-skip-browser-warning': 'true'
  });

  addText(text: CreateText): Observable<Text> {
    return this.http.post<ApiResponse<Text>>(this.baseUrl, text, { headers: this.headers }).pipe(
      map(response => response.data)
    );
  }

  getText(hash: string): Observable<Text> {
    return this.http.get<ApiResponse<Text>>(`${this.baseUrl}/${hash}`, { headers: this.headers }).pipe(
      map(response => response.data)
    );
  }
}
