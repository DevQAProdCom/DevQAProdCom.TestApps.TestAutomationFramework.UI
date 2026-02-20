import { Component } from '@angular/core';

@Component({
  selector: 'app-pg-ta-qa-test-page-keyboard',
  templateUrl: './pg-ta-qa-test-page-keyboard.component.html',
  styleUrls: ['./pg-ta-qa-test-page-keyboard.component.css']
})
export class PgTaQaTestPageKeyboardComponent {
  keyDownCode: string | null = null;
  keyDownValue: string | null = null;

  keyUpCode: string | null = null;
  keyUpValue: string | null = null;

  keyDownUpCode: string | null = null;
  keyDownUpValue: string | null = null;

  sendKeysCode: string | null = null;
  sendKeysValue: string | null = null;

  keyPressEventInterceptorkeyDownCode: string | null = null;
  keyPressEventInterceptorkeyDownValue: string | null = null;

  keyPressEventInterceptorkeyUpCode: string | null = null;
  keyPressEventInterceptorkeyUpValue: string | null = null;

  keyDownEventInterceptor_onMouseClick() {
    this.keyDownCode = null;
    this.keyDownValue = null;
  }

  keyDownEventInterceptor_onKeyDown(event: KeyboardEvent) {
    event.preventDefault();
    this.keyDownCode = event.keyCode.toString() + " KeyDown";
    this.keyDownValue = event.key + " KeyDown";
  }

  keyDownUpEventInterceptor_onMouseClick() {
    this.keyDownUpCode = null;
    this.keyDownUpValue = null;
  }

  keyDownUpEventInterceptor_onKeyDown(event: KeyboardEvent) {
    event.preventDefault();
    this.keyDownUpCode = event.keyCode.toString() + " KeyDown";
    this.keyDownUpValue = event.key + " KeyDown";
  }

  keyDownUpEventInterceptor_onKeyUp(event: KeyboardEvent) {
    event.preventDefault();
    this.keyDownUpCode = event.keyCode.toString() + " KeyUp";
    this.keyDownUpValue = event.key + " KeyUp";
  }

  keyDownEventInterceptor_onKeyUp(event: KeyboardEvent) {
    event.preventDefault();
  }

  keyUpEventInterceptor_onMouseClick() {
    this.keyUpCode = null;
    this.keyUpValue = null;
  }

  keyUpEventInterceptor_onKeyDown(event: KeyboardEvent) {
    event.preventDefault();

    //if (event.keyCode === 9) {
    //  // Prevent the default behavior (moving focus to the next control)
    //  console.log("onKeyDown_KeyUpEventInterceptor prevent default");
    //}
  }

  keyUpEventInterceptor_onKeyUp(event: KeyboardEvent) {
    event.preventDefault();
    this.keyUpCode = event.keyCode.toString();
    this.keyUpValue = event.key;
  }

  keyPressEventInterceptor_onMouseClick() {
    this.keyPressEventInterceptorkeyDownCode = null;
    this.keyPressEventInterceptorkeyDownValue = null;

    this.keyPressEventInterceptorkeyUpCode = null;
    this.keyPressEventInterceptorkeyUpValue = null;
  }

  keyPressEventInterceptor_onKeyDown(event: KeyboardEvent) {
    event.preventDefault();
    this.keyPressEventInterceptorkeyDownCode = event.keyCode.toString();
    this.keyPressEventInterceptorkeyDownValue = event.key;
  }

  keyPressEventInterceptor_onKeyUp(event: KeyboardEvent) {
    event.preventDefault();
    this.keyPressEventInterceptorkeyUpCode = event.keyCode.toString();
    this.keyPressEventInterceptorkeyUpValue = event.key;
  }
}
