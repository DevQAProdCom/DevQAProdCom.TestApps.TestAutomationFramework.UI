import { Component } from '@angular/core';
import { CookieService } from '../services/cookie.service';
import { Const } from '../Const';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pg-ta-qa-test-page-login',
  templateUrl: './pg-ta-qa-test-page-login.component.html',
  styleUrls: ['./pg-ta-qa-test-page-login.component.css']
})
export class PgTaQaTestPageLoginComponent {

  username: string = '';
  password: string = '';

  constructor(private router: Router) { }

  login(username: string, password: string): void {
    // Ideally, you would validate the credentials here
    // If validation is successful, navigate to the home page
    console.log("loginaaaa");
    this.router.navigate(['/HomeTestPage']);
  }

  onSubmit() {
    this.login(this.username, this.password);
  }
}

