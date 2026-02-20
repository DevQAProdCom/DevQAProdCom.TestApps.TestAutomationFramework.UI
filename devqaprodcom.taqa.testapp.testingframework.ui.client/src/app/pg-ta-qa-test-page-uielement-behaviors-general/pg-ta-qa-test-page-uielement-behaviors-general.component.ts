import { Component } from '@angular/core';
import { Const } from '../Const';

@Component({
  selector: 'app-pg-ta-qa-test-page-uielement-behaviors-general',
  standalone: true,
  imports: [],
  templateUrl: './pg-ta-qa-test-page-uielement-behaviors-general.component.html',
  styleUrl: './pg-ta-qa-test-page-uielement-behaviors-general.component.css'
})
export class PgTaQaTestPageUiElementBehaviorsGeneralComponent {
  UiElementBehavior_RemoveAttributeJs_Style: string = Const.UiElementBehaviors_hyphenRightArrow + Const.RemoveAttributeJs + Const.hyphenRightArrow + Const.style;

}
