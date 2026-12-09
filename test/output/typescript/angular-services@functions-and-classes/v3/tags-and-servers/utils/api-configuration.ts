import { Injectable } from '@angular/core';

/**
 * Global API Configuration.
 */
@Injectable({
    providedIn: 'root',
  })
export class ApiConfiguration {
  public rootUrl: string = 'https://api.example.com/v1';
}
