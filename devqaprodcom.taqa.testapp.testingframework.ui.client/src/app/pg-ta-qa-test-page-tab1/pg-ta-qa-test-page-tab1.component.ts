import { Component } from '@angular/core';
import { CookieService } from '../services/cookie.service';
import { Const } from '../Const';

@Component({
  selector: 'app-pg-ta-qa-test-page-tab1',
  templateUrl: './pg-ta-qa-test-page-tab1.component.html',
  styleUrls: ['./pg-ta-qa-test-page-tab1.component.css']
})
export class PgTaQaTestPageTab1Component {
  constructor(private cookieService: CookieService) { }
  buttonText: string = Const.getCheckCookieButtonText(Const.TAB1);

  checkCookie() {
    if (this.cookieService.checkCookie(Const.COOKIE_A_NAME, Const.COOKIE_A_VALUE)) {
      this.buttonText = Const.getCheckCookieAFoundButtonText(Const.TAB1);
    } else {
      this.buttonText = Const.getCheckCookieANotFoundButtonText(Const.TAB1);
    }
  }
}

