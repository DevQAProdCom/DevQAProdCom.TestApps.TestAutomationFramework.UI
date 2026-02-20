import { Component, ViewEncapsulation, AfterViewInit, Renderer2 } from '@angular/core';
import { Const } from '../Const';
import { _getShadowRoot } from '@angular/cdk/platform';
import { PgTaQaTestPageSearchBaseComponent } from '../pg-ta-qa-test-page-search-base/pg-ta-qa-test-page-search-base';

@Component({
  selector: 'app-pg-ta-qa-test-page-selenium',
  templateUrl: './pg-ta-qa-test-page-selenium.component.html',
  styleUrls: ['./pg-ta-qa-test-page-selenium.component.css'],
})

export class PgTaQaTestPageSeleniumComponent extends PgTaQaTestPageSearchBaseComponent implements AfterViewInit {

  Page_UiElementsList_Of_Frame_Complex_UiElements_As_Class_ShadowRootHost_Complex_UiElement_As_Class_ShadowRootHost_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_Frame_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Simple_UiElement_As_Interface;

  constructor(protected renderer: Renderer2) {
    super(renderer); // Call the base class constructor
  }

  ngAfterViewInit(): void {
    this.add_Page_FrameComplexUiElementAsClass_1ad9_ShadowRootHostComplexUiElementAsClass_1ad9_ShadowRootHostSimpleUiElementAsInterface_1ad9();
  }

  add_Page_FrameComplexUiElementAsClass_1ad9_ShadowRootHostComplexUiElementAsClass_1ad9_ShadowRootHostSimpleUiElementAsInterface_1ad9(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfFrameComplexUiElementsAsClass-shadowRootHostComplexUiElementAsClass-shadowRootHostSimpleUiElementAsInterface");

    if (cell) {
      var shRt1_shRt1 = this.createShadowRootHost({ id: 'frame_shRt_shRt' });
      var shRt1 = this.createShadowRootHost({ id: 'frame_shRt', elementsArray: [shRt1_shRt1] });

      var frame1 = this.createFrame({ id: 'frame1', elementsArray: [shRt1] });
      var frame2 = this.createFrame({ id: 'frame2' });

      cell.appendChild(frame1)
      cell.appendChild(frame2)
    }
  }
}
