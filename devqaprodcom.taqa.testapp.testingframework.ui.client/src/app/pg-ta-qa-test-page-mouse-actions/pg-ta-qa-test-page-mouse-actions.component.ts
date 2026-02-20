import { Component } from '@angular/core';

@Component({
  selector: 'app-pg-ta-qa-test-page-mouse-actions',
  templateUrl: './pg-ta-qa-test-page-mouse-actions.component.html',
  styleUrls: ['./pg-ta-qa-test-page-mouse-actions.component.css']
})

export class PgTaQaTestPageMouseActionsComponent {
  MouseMove_MouseEnter: string = "MouseMove (MouseEnter)";

  onElement_MouseMove_MouseEnter(event: Event) {
    event.preventDefault();
    const mouseUpButton = document.getElementById('element-for-mouse-move-mouse-enter') as HTMLButtonElement;

    if (mouseUpButton) {
      mouseUpButton.textContent = 'Element for Mouse Move (Mouse Enter) - Content After Mouse Move (Mouse Enter)';
    }
  }
}
