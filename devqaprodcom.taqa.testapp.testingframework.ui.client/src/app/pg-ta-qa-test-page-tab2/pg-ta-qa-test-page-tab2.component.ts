import { Component} from '@angular/core';
import { CookieService } from '../services/cookie.service';
import { Const } from '../Const';

@Component({
  selector: 'app-pg-ta-qa-test-page-tab2',
  templateUrl: './pg-ta-qa-test-page-tab2.component.html',
  styleUrls: ['./pg-ta-qa-test-page-tab2.component.css']
})
export class PgTaQaTestPageTab2Component {
  constructor(private cookieService: CookieService) { }
  buttonText: string = Const.getCheckCookieButtonText(Const.TAB2);

  checkCookie() {
    if (this.cookieService.checkCookie(Const.COOKIE_A_NAME, Const.COOKIE_A_VALUE)) {
      this.buttonText = Const.getCheckCookieAFoundButtonText(Const.TAB2);
    } else {
      this.buttonText = Const.getCheckCookieANotFoundButtonText(Const.TAB2);
    }
  }
}

