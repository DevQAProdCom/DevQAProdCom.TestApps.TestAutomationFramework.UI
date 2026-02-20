import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root', // Makes the service globally available
})
export class CookieService {
  constructor() { }

  /**
   * Checks if a cookie with a specific name and value exists.
   * @param name The name of the cookie to check.
   * @param value The value of the cookie to match.
   * @returns True if the cookie exists with the specified value, otherwise false.
   */
  checkCookie(name: string, value: string): boolean {
    return document.cookie.split(';').some(cookie => {
      const [cookieName, cookieValue] = cookie.trim().split('=');
      return cookieName === name && cookieValue === value;
    });
  }
}
