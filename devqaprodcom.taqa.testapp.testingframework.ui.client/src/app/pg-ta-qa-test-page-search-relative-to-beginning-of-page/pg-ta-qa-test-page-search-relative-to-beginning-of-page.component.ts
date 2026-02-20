import { Component, ViewEncapsulation, AfterViewInit, Renderer2 } from '@angular/core';
import { Const } from '../Const';
import { _getShadowRoot } from '@angular/cdk/platform';
import { PgTaQaTestPageSearchBaseComponent } from '../pg-ta-qa-test-page-search-base/pg-ta-qa-test-page-search-base';

@Component({
  selector: 'app-pg-ta-qa-test-page-search-relative-to-beginning-of-page',
  templateUrl: './pg-ta-qa-test-page-search-relative-to-beginning-of-page.component.html',
  styleUrls: ['./pg-ta-qa-test-page-search-relative-to-beginning-of-page.component.css'],
})

export class PgTaQaTestPageSearchRelativeToBeginningOfPageComponent extends PgTaQaTestPageSearchBaseComponent implements AfterViewInit {
  constructor(protected renderer: Renderer2) {
    super(renderer); // Call the base class constructor
  }

  Page_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.Simple_UiElement_As_Interface;
  Page_UiElementsList_Of_Simple_UiElements_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_Simple_UiElements_As_Interface;

  Page_Complex_UiElement_As_Class_Header: string = Const.Page_hyphenRightArrow + Const.Complex_UiElement_As_Class;
  Page_UiElementsList_Of_Complex_UiElements_As_Class_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_Complex_UiElements_As_Class;

  Page_Frame_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.Frame_Simple_UiElement_As_Interface;
  Page_UiElementsList_Of_Frame_Simple_UiElements_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_Frame_Simple_UiElements_As_Interface;
  Page_Frame_Complex_UiElement_As_Class_Frame_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Simple_UiElement_As_Interface;

  Page_ShadowRootHost_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.ShadowRootHost_Simple_UiElement_As_Interface;
  Page_UiElementsList_Of_ShadowRootHost_Simple_UiElements_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_ShadowRootHost_Simple_UiElements_As_Interface;
  Page_ShadowRootHost_Complex_UiElement_As_Class_ShadowRootHost_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Simple_UiElement_As_Interface;


  ngAfterViewInit(): void {
    this.add_Page_SimpleUiElementAsInterface_e424();
    this.add_Page_ComplexUiElementAsClass_4fe1();
    this.add_Page_UiElementsListOfSimpleUiElementsAsInterface_36d9();
    this.add_Page_UiElementsListOfComplexUiElementsAsClass_e125();
    this.add_Page_FrameSimpleUiElementAsInterface_c7bd();
    this.add_Page_UiElementsListOfFrameSimpleUiElementsAsInterface_1fc6();
    this.add_Page_FrameComplexUiElementAsClass_07e0_FrameSimpleUiElementAsInterface_07e0();
    this.add_Page_ShadowRootHostSimpleUiElementAsInterface_4d55();
    this.add_Page_UiElementsListOfShadowRootHostUiElementsAsInterface_bbd6();
    this.add_Page_ShadowRootHostComplexUiElementAsClass_740c_ShadowRootHostSimpleUiElementAsInterface740c();
  }

  add_Page_SimpleUiElementAsInterface_e424(): void {
    const cell = document.getElementById("cell-page-simpleUiElementAsInterface");

    if (cell) {
      const page_simpleUiElementAsInterface_e424 = Const.page_hyphenRightArrow + this.getSimpleUiElementAsInterfaceWithId("e424");
      const simpleUiElement = this.createButtonWithId(page_simpleUiElementAsInterface_e424);
      cell.appendChild(simpleUiElement);
    }
  }

  add_Page_UiElementsListOfSimpleUiElementsAsInterface_36d9(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfSimpleUiElementsAsInterface");

    if (cell) {
      const guid = "36d9";
      const page_simpleUiElementAsInterface_36d9_Indx1 = Const.page_hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithId(guid, 1);
      const page_simpleUiElementAsInterface_36d9_Indx2 = Const.page_hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithId(guid, 2);

      const simpleUiElementAsInterface_36d9_Indx1 = this.createButtonWithId(page_simpleUiElementAsInterface_36d9_Indx1);
      const simpleUiElementAsInterface_36d9_Indx2 = this.createButtonWithId(page_simpleUiElementAsInterface_36d9_Indx2);

      cell.appendChild(simpleUiElementAsInterface_36d9_Indx1);
      cell.appendChild(simpleUiElementAsInterface_36d9_Indx2);
    }
  }

  add_Page_ComplexUiElementAsClass_4fe1(): void {
    const cell = document.getElementById("cell-page-complexUiElementAsClass");

    if (cell) {
      const page_complexUiElementAsClass_4fe1 = Const.page_hyphenRightArrow + this.getComplexUiElementAsClassWithId("4fe1");
      const complexUiElement = this.createDivWithText(page_complexUiElementAsClass_4fe1);
      cell.appendChild(complexUiElement);
    }
  }

  add_Page_UiElementsListOfComplexUiElementsAsClass_e125(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfComplexUiElementsAsClass");

    if (cell) {
      const guid = "e125";
      const page_complexUiElementAsInterface_e125_Indx1 = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid, 1);
      const page_complexUiElementAsInterface_e125_Indx2 = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid, 2);

      const complexUiElementAsClass_e125_Indx1 = this.createDivWithText(page_complexUiElementAsInterface_e125_Indx1);
      const complexUiElementAsClass_e125_Indx2 = this.createDivWithText(page_complexUiElementAsInterface_e125_Indx2);

      cell.appendChild(complexUiElementAsClass_e125_Indx1);
      cell.appendChild(complexUiElementAsClass_e125_Indx2);
    }
  }

  add_Page_FrameSimpleUiElementAsInterface_c7bd(): void {
    const cell = document.getElementById("cell-page-frameSimpleUiElementAsInterface");

    if (cell) {
      const page_frameSimpleUiElementAsInterface_c7bd = Const.page_hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId("c7bd");

      const frame = this.createFrame({ id: page_frameSimpleUiElementAsInterface_c7bd });
      cell.appendChild(frame);
    }
  }

  add_Page_UiElementsListOfFrameSimpleUiElementsAsInterface_1fc6(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfFrameSimpleUiElementsAsInterface");

    if (cell) {
      const guid = "1fc6";
      const page_frameSimpleUiElementAsInterface_1fc6_Indx1 = Const.page_hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid, 1);
      const page_frameSimpleUiElementAsInterface_1fc6_Indx2 = Const.page_hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid, 2);

      const frameSimpleUiElementAsInterface_1fc6_Indx1 = this.createFrame({ id: page_frameSimpleUiElementAsInterface_1fc6_Indx1 });
      const frameSimpleUiElementAsInterface_1fc6_Indx2 = this.createFrame({ id: page_frameSimpleUiElementAsInterface_1fc6_Indx2 });

      cell.appendChild(frameSimpleUiElementAsInterface_1fc6_Indx1);
      cell.appendChild(frameSimpleUiElementAsInterface_1fc6_Indx2);
    }
  }

  add_Page_FrameComplexUiElementAsClass_07e0_FrameSimpleUiElementAsInterface_07e0(): void {
    const cell = document.getElementById("cell-page-frameComplexUiElementAsClass-frameSimpleUiElementAsInterface");

    if (cell) {
      const guid = "07e0";
      const page_frameComplexUiElementAsClass_07e0 = Const.page_hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid);
      const page_frameComplexUiElementAsClass_07e0_frameSimpleUiElementAsInterface_07e0 = page_frameComplexUiElementAsClass_07e0 + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid);
      const frame = this.createFrameInFrame({ id_frame_parent: page_frameComplexUiElementAsClass_07e0, id_frame_child: page_frameComplexUiElementAsClass_07e0_frameSimpleUiElementAsInterface_07e0 });

      cell.appendChild(frame);
    }
  }

  add_Page_ShadowRootHostSimpleUiElementAsInterface_4d55(): void {
    const cell = document.getElementById("cell-page-shadowRootHostSimpleUiElementAsInterface");

    if (cell) {
      const page_shadowRootHostSimpleUiElementAsInterface_4d55 = Const.page_hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId("4d55");

      const shadowRootHost = this.createShadowRootHost({ id: page_shadowRootHostSimpleUiElementAsInterface_4d55 });
      cell.appendChild(shadowRootHost);
    }
  }

  add_Page_UiElementsListOfShadowRootHostUiElementsAsInterface_bbd6(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfShadowRootHostSimpleUiElementsAsInterface");

    if (cell) {
      const guid = "bbd6";
      const page_shadowRootHostSimpleUiElementAsInterface_bbd6_Indx1 = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid, 1);
      const page_shadowRootHostSimpleUiElementAsInterface_bbd6_Indx2 = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid, 2);

      const shadowRootHostSimpleUiElementAsInterface_bbd6_Indx1 = this.createShadowRootHost({ id: page_shadowRootHostSimpleUiElementAsInterface_bbd6_Indx1 });
      const shadowRootHostSimpleUiElementAsInterface_bbd6_Indx2 = this.createShadowRootHost({ id: page_shadowRootHostSimpleUiElementAsInterface_bbd6_Indx2 });

      cell.appendChild(shadowRootHostSimpleUiElementAsInterface_bbd6_Indx1);
      cell.appendChild(shadowRootHostSimpleUiElementAsInterface_bbd6_Indx2);
    }
  }

  add_Page_ShadowRootHostComplexUiElementAsClass_740c_ShadowRootHostSimpleUiElementAsInterface740c(): void {
    const cell = document.getElementById("cell-page-shadowRootHostComplexUiElementAsClass-shadowRootHostSimpleUiElementAsInterface");

    if (cell) {
      const guid = "740c";
      const page_shadowRootHostComplexUiElementAsClass_740c = Const.page_hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid);
      const page_shadowRootHostComplexUiElementAsClass_740c_shadowRootHostSimpleUiElementAsInterface_740c = page_shadowRootHostComplexUiElementAsClass_740c + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid);
      const shadowRootHost = this.createShadowRootHostInShadowRootHost({ id_shadowRootHost_parent: page_shadowRootHostComplexUiElementAsClass_740c, id_shadowRootHost_child: page_shadowRootHostComplexUiElementAsClass_740c_shadowRootHostSimpleUiElementAsInterface_740c });

      cell.appendChild(shadowRootHost);
    }
  }
}
