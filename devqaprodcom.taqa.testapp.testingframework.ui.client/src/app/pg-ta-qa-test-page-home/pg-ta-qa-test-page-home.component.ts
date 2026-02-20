import { Component } from '@angular/core';
import { CookieService } from '../services/cookie.service';
import { Const } from '../Const';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pg-ta-qa-test-page-home',
  templateUrl: './pg-ta-qa-test-page-home.component.html',
  styleUrls: ['./pg-ta-qa-test-page-home.component.css']
})
export class PgTaQaTestPageHomeComponent {
  constructor(private router: Router) { }


}

