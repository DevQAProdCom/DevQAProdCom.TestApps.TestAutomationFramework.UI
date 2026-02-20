import { Component} from '@angular/core';
import { CookieService } from '../services/cookie.service';
import { Const } from '../Const';

@Component({
  selector: 'app-pg-ta-qa-test-page-tab3',
  templateUrl: './pg-ta-qa-test-page-tab3.component.html',
  styleUrls: ['./pg-ta-qa-test-page-tab3.component.css']
})
export class PgTaQaTestPageTab3Component {
  constructor(private cookieService: CookieService) { }
  buttonText: string = Const.getCheckCookieButtonText(Const.TAB3);

  checkCookie() {
    if (this.cookieService.checkCookie(Const.COOKIE_B_NAME, Const.COOKIE_B_VALUE)) {
      this.buttonText = Const.getCheckCookieBFoundButtonText(Const.TAB3);
    } else {
      this.buttonText = Const.getCheckCookieBNotFoundButtonText(Const.TAB3);
    }
  }
}

