import { Component, ViewEncapsulation, AfterViewInit, Renderer2 } from '@angular/core';
import { Const } from '../Const';
import { _getShadowRoot } from '@angular/cdk/platform';
import { PgTaQaTestPageSearchBaseComponent } from '../pg-ta-qa-test-page-search-base/pg-ta-qa-test-page-search-base';

@Component({
  selector: 'app-pg-ta-qa-test-page-search-rel-to-srh-complex-uielement',
  templateUrl: './pg-ta-qa-test-page-search-rel-to-srh-complex-uielement.component.html',
  styleUrls: ['./pg-ta-qa-test-page-search-rel-to-srh-complex-uielement.component.css'],
})

export class PgTaQaTestPageSearchRelativeToShadowRootHostComplexUiElementComponent extends PgTaQaTestPageSearchBaseComponent implements AfterViewInit {
  constructor(protected renderer: Renderer2) {
    super(renderer); // Call the base class constructor
  }

  Page_ShadowRootHost_Complex_UiElement_As_Class_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Simple_UiElement_As_Interface;
  Page_ShadowRootHost_Complex_UiElement_As_Class_Complex_UiElement_As_Class_Header: string = Const.Page_hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Complex_UiElement_As_Class;
  Page_ShadowRootHost_Complex_UiElement_As_Class_UiElementsList_Of_Simple_UiElements_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_Simple_UiElements_As_Interface;
  Page_ShadowRootHost_Complex_UiElement_As_Class_UiElementsList_Of_Complex_UiElements_As_Class_Header: string = Const.Page_hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_Complex_UiElements_As_Class;
  Page_ShadowRootHost_Complex_UiElement_As_Class_Frame_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Simple_UiElement_As_Interface;
  Page_ShadowRootHost_Complex_UiElement_As_Class_UiElementsList_Of_Frame_Simple_UiElements_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_Frame_Simple_UiElements_As_Interface;
  Page_ShadowRootHost_Complex_UiElement_As_Class_Frame_Complex_UiElement_As_Class_Frame_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Simple_UiElement_As_Interface;
  Page_ShadowRootHost_Complex_UiElement_As_Class_ShadowRootHost_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Simple_UiElement_As_Interface;
  Page_ShadowRootHost_Complex_UiElement_As_Class_UiElementsList_Of_ShadowRootHost_Simple_UiElements_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_ShadowRootHost_Simple_UiElements_As_Interface;
  Page_ShadowRootHost_Complex_UiElement_As_Class_ShadowRootHost_Complex_UiElement_As_Class_ShadowRootHost_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Simple_UiElement_As_Interface;

  ngAfterViewInit(): void {
    this.add_Page_ShadowRootHostComplexUiElementAsClass_5282_SimpleUiElementAsInterface_5282();
    this.add_Page_ShadowRootHostComplexUiElementAsClass_8a39_ComplexUiElementAsClass_8a39();
    this.add_Page_ShadowRootHostComplexUiElementAsClass_3134_UiElementsListOfSimpleUiElementsAsInterface_4d30();
    this.add_Page_ShadowRootHostComplexUiElementAsClass_8c40_UiElementsListOfComplexUiElementsAsClass_43de();
    this.add_Page_ShadowRootHostComplexUiElementAsClass_66c4_FrameSimpleUiElementAsInterface_66c4();
    this.add_Page_ShadowRootHostComplexUiElementAsClass_f789_UiElementsListOfFrameSimpleUiElementsAsInterface_f789();
    this.add_Page_ShadowRootHostComplexUiElementAsClass_8d68_FrameComplexUiElementAsClass_8d68_FrameSimpleUiElementAsInterface_8d68();
    this.add_Page_ShadowRootHostComplexUiElementAsClass_7fbe_ShadowRootHostSimpleUiElementAsInterface_7fbe();
    this.add_Page_ShadowRootHostComplexUiElementAsClass_ba6b_UiElementsListOfFrameSimpleUiElementsAsInterface_ba6b();
    this.add_Page_ShadowRootHostComplexUiElementAsClass_4e79_ShadowRootHostComplexUiElementAsClass_bb3d_ShadowRootHostSimpleUiElementAsInterface_bb3d();
  }

  add_Page_ShadowRootHostComplexUiElementAsClass_5282_SimpleUiElementAsInterface_5282(): void {
    const cell = document.getElementById("cell-page-shadowRootHostComplexUiElementAsClass-simpleUiElementAsInterface");

    if (cell) {
      const guid_5282 = '5282';
      const page_shadowRootHostComplexUiElementAsClass_5282 = Const.page_hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid_5282);
      const page_shadowRootHostComplexUiElementAsClass_5282_simpleUiElementAsInterface_5282 = page_shadowRootHostComplexUiElementAsClass_5282 + Const.hyphenRightArrow + this.getSimpleUiElementAsInterfaceWithId(guid_5282);
      const simpleUiElement_child = this.createButtonWithId(page_shadowRootHostComplexUiElementAsClass_5282_simpleUiElementAsInterface_5282);
      const shadowRootHostComplexUiElement_parent = this.createShadowRootHost({ id: page_shadowRootHostComplexUiElementAsClass_5282, elementsArray: [simpleUiElement_child] });

      cell.appendChild(shadowRootHostComplexUiElement_parent);
    }
  }

  add_Page_ShadowRootHostComplexUiElementAsClass_8a39_ComplexUiElementAsClass_8a39(): void {
    const cell = document.getElementById("cell-page-shadowRootHostComplexUiElementAsClass-complexUiElementAsClass");

    if (cell) {
      const guid_8a39 = '8a39';
      const page_shadowRootHostComplexUiElementAsClass_8a39 = Const.page_hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid_8a39);
      const page_shadowRootHostComplexUiElementAsClass_8a39_complexUiElementAsClass_8a39 = page_shadowRootHostComplexUiElementAsClass_8a39 + Const.hyphenRightArrow + this.getComplexUiElementAsClassWithId("8a39");
      const complexUiElement_child = this.createDivWithText(page_shadowRootHostComplexUiElementAsClass_8a39_complexUiElementAsClass_8a39);

      const shadowRootHostComplexUiElement_parent = this.createShadowRootHost({ id: page_shadowRootHostComplexUiElementAsClass_8a39, elementsArray: [complexUiElement_child] });

      cell.appendChild(shadowRootHostComplexUiElement_parent);
    }
  }

  add_Page_ShadowRootHostComplexUiElementAsClass_3134_UiElementsListOfSimpleUiElementsAsInterface_4d30(): void {
    const cell = document.getElementById("cell-page-shadowRootHostComplexUiElementAsClass-uiElementsListOfSimpleUiElementsAsInterface");

    if (cell) {
      const page_shadowRootHostComplexUiElementAsClass_3134 = Const.page_hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId('3134');

      const guid_4d30 = '4d30';
      const page_shadowRootHostComplexUiElementAsClass_3134_uiElementsListSimpleUiElementAsInterface_4d30_Indx1 = page_shadowRootHostComplexUiElementAsClass_3134 + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithId(guid_4d30, 1);
      const page_shadowRootHostComplexUiElementAsClass_3134_uiElementsListSimpleUiElementAsInterface_4d30_Indx2 = page_shadowRootHostComplexUiElementAsClass_3134 + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithId(guid_4d30, 2);
      const simpleUiElementAsInterface_4d30_Indx1 = this.createButtonWithId(page_shadowRootHostComplexUiElementAsClass_3134_uiElementsListSimpleUiElementAsInterface_4d30_Indx1);
      const simpleUiElementAsInterface_4d30_Indx2 = this.createButtonWithId(page_shadowRootHostComplexUiElementAsClass_3134_uiElementsListSimpleUiElementAsInterface_4d30_Indx2);
      const shadowRootHostComplexUiElement_parent = this.createShadowRootHost({ id: page_shadowRootHostComplexUiElementAsClass_3134, elementsArray: [simpleUiElementAsInterface_4d30_Indx1, simpleUiElementAsInterface_4d30_Indx2] });

      cell.appendChild(shadowRootHostComplexUiElement_parent);
    }
  }

  add_Page_ShadowRootHostComplexUiElementAsClass_8c40_UiElementsListOfComplexUiElementsAsClass_43de(): void {
    const cell = document.getElementById("cell-page-shadowRootHostComplexUiElementAsClass-uiElementsListOfComplexUiElementsAsClass");

    if (cell) {
      const page_shadowRootHostComplexUiElementAsClass_8c40 = Const.page_hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId('8c40');

      const guid_43de = '43de';
      const page_shadowRootHostComplexUiElementAsClass_8c40_uiElementsListComplexUiElementAsClass_43de_Indx1 = page_shadowRootHostComplexUiElementAsClass_8c40 + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_43de, 1);
      const page_shadowRootHostComplexUiElementAsClass_8c40_uiElementsListComplexUiElementAsClass_43de_Indx2 = page_shadowRootHostComplexUiElementAsClass_8c40 + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_43de, 2);
      const complexUiElementAsClass_43de_Indx1 = this.createDivWithText(page_shadowRootHostComplexUiElementAsClass_8c40_uiElementsListComplexUiElementAsClass_43de_Indx1);
      const complexUiElementAsClass_43de_Indx2 = this.createDivWithText(page_shadowRootHostComplexUiElementAsClass_8c40_uiElementsListComplexUiElementAsClass_43de_Indx2);
      const shadowRootHostComplexUiElement_parent = this.createShadowRootHost({ id: page_shadowRootHostComplexUiElementAsClass_8c40, elementsArray: [complexUiElementAsClass_43de_Indx1, complexUiElementAsClass_43de_Indx2] });

      cell.appendChild(shadowRootHostComplexUiElement_parent);
    }
  }

  add_Page_ShadowRootHostComplexUiElementAsClass_66c4_FrameSimpleUiElementAsInterface_66c4(): void {
    const cell = document.getElementById("cell-page-shadowRootHostComplexUiElementAsClass-frameSimpleUiElementAsInterface");

    if (cell) {
      const guid_66c4 = '66c4';
      const page_shadowRootHostComplexUiElementAsClass_66c4 = Const.page_hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid_66c4);
      const page_shadowRootHostComplexUiElementAsClass_66c4_frameSimpleUiElementAsInterface_66c4 = page_shadowRootHostComplexUiElementAsClass_66c4 + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid_66c4);
      const frameUiElement_child = this.createFrame({ id: page_shadowRootHostComplexUiElementAsClass_66c4_frameSimpleUiElementAsInterface_66c4 });

      const shadowRootHostComplexUiElement_parent = this.createShadowRootHost({ id: page_shadowRootHostComplexUiElementAsClass_66c4, elementsArray: [frameUiElement_child] });
      cell.appendChild(shadowRootHostComplexUiElement_parent);
    }
  }

  add_Page_ShadowRootHostComplexUiElementAsClass_f789_UiElementsListOfFrameSimpleUiElementsAsInterface_f789(): void {
    const cell = document.getElementById("cell-page-shadowRootHostComplexUiElementAsClass-uiElementsListOfFrameSimpleUiElementsAsInterface");

    if (cell) {
      const guid_f789 = 'f789';
      const page_shadowRootHostComplexUiElementAsClass_f789 = Const.page_hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid_f789);

      const page_shadowRootHostComplexUiElementAsClass_f789_frameSimpleUiElementAsInterface_f789_Indx1 = page_shadowRootHostComplexUiElementAsClass_f789 + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid_f789, 1);
      const page_shadowRootHostComplexUiElementAsClass_f789_frameSimpleUiElementAsInterface_f789_Indx2 = page_shadowRootHostComplexUiElementAsClass_f789 + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid_f789, 2);

      const frameSimpleUiElementAsInterface_f789_Indx1 = this.createFrame({ id: page_shadowRootHostComplexUiElementAsClass_f789_frameSimpleUiElementAsInterface_f789_Indx1 });
      const frameSimpleUiElementAsInterface_f789_Indx2 = this.createFrame({ id: page_shadowRootHostComplexUiElementAsClass_f789_frameSimpleUiElementAsInterface_f789_Indx2 });
      const shadowRootHostComplexUiElement_parent = this.createShadowRootHost({ id: page_shadowRootHostComplexUiElementAsClass_f789, elementsArray: [frameSimpleUiElementAsInterface_f789_Indx1, frameSimpleUiElementAsInterface_f789_Indx2] });

      cell.appendChild(shadowRootHostComplexUiElement_parent);
    }
  }

  add_Page_ShadowRootHostComplexUiElementAsClass_8d68_FrameComplexUiElementAsClass_8d68_FrameSimpleUiElementAsInterface_8d68(): void {
    const cell = document.getElementById("cell-page-shadowRootHostComplexUiElementAsClass-frameComplexUiElementAsClass-frameSimpleUiElementAsInterface");

    if (cell) {
      const guid_8d68 = '8d68';

      const page_shadowRootHostComplexUiElementAsClass_8d68 = Const.page_hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid_8d68);
      const page_shadowRootHostComplexUiElementAsClass_8d68_frameComplexUiElementAsClass_8d68 = page_shadowRootHostComplexUiElementAsClass_8d68 + Const.hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid_8d68);
      const page_shadowRootHostComplexUiElementAsClass_8d68_frameComplexUiElementAsClass_8d68_frameSimpleUiElementAsInterface_8d68 = page_shadowRootHostComplexUiElementAsClass_8d68_frameComplexUiElementAsClass_8d68 + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid_8d68);

      const frameUiElement_child = this.createFrameInFrame({ id_frame_parent: page_shadowRootHostComplexUiElementAsClass_8d68_frameComplexUiElementAsClass_8d68, id_frame_child: page_shadowRootHostComplexUiElementAsClass_8d68_frameComplexUiElementAsClass_8d68_frameSimpleUiElementAsInterface_8d68 });
      const shadowRootHostComplexUiElement_parent = this.createShadowRootHost({ id: page_shadowRootHostComplexUiElementAsClass_8d68, elementsArray: [frameUiElement_child] });

      cell.appendChild(shadowRootHostComplexUiElement_parent);
    }
  }

  add_Page_ShadowRootHostComplexUiElementAsClass_7fbe_ShadowRootHostSimpleUiElementAsInterface_7fbe(): void {
    const cell = document.getElementById("cell-page-shadowRootHostComplexUiElementAsClass-shadowRootHostSimpleUiElementAsInterface");

    if (cell) {
      const guid_7fbe = '7fbe';
      const page_shadowRootHostComplexUiElementAsClass_7fbe = Const.page_hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid_7fbe);
      const page_shadowRootHostComplexUiElementAsClass_7fbe_shadowRootHostSimpleUiElementAsInterface_7fbe = page_shadowRootHostComplexUiElementAsClass_7fbe + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid_7fbe);
      const shadowRootHostUiElement_child = this.createShadowRootHost({ id: page_shadowRootHostComplexUiElementAsClass_7fbe_shadowRootHostSimpleUiElementAsInterface_7fbe });
      const shadowRootHostComplexUiElement_parent = this.createShadowRootHost({ id: page_shadowRootHostComplexUiElementAsClass_7fbe, elementsArray: [shadowRootHostUiElement_child] });
      cell.appendChild(shadowRootHostComplexUiElement_parent);
    }
  }

  add_Page_ShadowRootHostComplexUiElementAsClass_ba6b_UiElementsListOfFrameSimpleUiElementsAsInterface_ba6b(): void {
    const cell = document.getElementById("cell-page-shadowRootHostComplexUiElementAsClass-uiElementsListOfShadowRootHostSimpleUiElementsAsInterface");

    if (cell) {
      const guid_ba6b = 'ba6b';
      const page_shadowRootHostComplexUiElementAsClass_ba6b = Const.page_hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid_ba6b);

      const page_shadowRootHostComplexUiElementAsClass_ba6b_shadowRootHostSimpleUiElementAsInterface_ba6b_Indx1 = page_shadowRootHostComplexUiElementAsClass_ba6b + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid_ba6b, 1);
      const page_shadowRootHostComplexUiElementAsClass_ba6b_shadowRootHostSimpleUiElementAsInterface_ba6b_Indx2 = page_shadowRootHostComplexUiElementAsClass_ba6b + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid_ba6b, 2);

      const shadowRootHostSimpleUiElementAsInterface_ba6b_Indx1 = this.createShadowRootHost({ id: page_shadowRootHostComplexUiElementAsClass_ba6b_shadowRootHostSimpleUiElementAsInterface_ba6b_Indx1 });
      const shadowRootHostSimpleUiElementAsInterface_ba6b_Indx2 = this.createShadowRootHost({ id: page_shadowRootHostComplexUiElementAsClass_ba6b_shadowRootHostSimpleUiElementAsInterface_ba6b_Indx2 });
      const shadowRootHostComplexUiElement_parent = this.createShadowRootHost({ id: page_shadowRootHostComplexUiElementAsClass_ba6b, elementsArray: [shadowRootHostSimpleUiElementAsInterface_ba6b_Indx1, shadowRootHostSimpleUiElementAsInterface_ba6b_Indx2] });
      cell.appendChild(shadowRootHostComplexUiElement_parent);
    }
  }

  add_Page_ShadowRootHostComplexUiElementAsClass_4e79_ShadowRootHostComplexUiElementAsClass_bb3d_ShadowRootHostSimpleUiElementAsInterface_bb3d(): void {
    const cell = document.getElementById("cell-page-shadowRootHostComplexUiElementAsClass-shadowRootHostComplexUiElementAsClass-shadowRootHostSimpleUiElementAsInterface");

    if (cell) {
      const guid_4e79 = '4e79';
      const guid_bb3d = 'bb3d';

      const page_shadowRootHostComplexUiElementAsClass_4e79 = Const.page_hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid_4e79);
      const page_shadowRootHostComplexUiElementAsClass_4e79_ShadowRootHostComplexUiElementAsClass_bb3d = page_shadowRootHostComplexUiElementAsClass_4e79 + Const.hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid_bb3d);
      const page_shadowRootHostComplexUiElementAsClass_4e79_ShadowRootHostComplexUiElementAsClass_bb3d_ShadowRootHostSimpleUiElementAsInterface_bb3d = page_shadowRootHostComplexUiElementAsClass_4e79_ShadowRootHostComplexUiElementAsClass_bb3d + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid_bb3d);

      const shadowRootHostUiElement_child = this.createShadowRootHostInShadowRootHost({ id_shadowRootHost_parent: page_shadowRootHostComplexUiElementAsClass_4e79_ShadowRootHostComplexUiElementAsClass_bb3d, id_shadowRootHost_child: page_shadowRootHostComplexUiElementAsClass_4e79_ShadowRootHostComplexUiElementAsClass_bb3d_ShadowRootHostSimpleUiElementAsInterface_bb3d });
      const shadowRootHostComplexUiElement_parent = this.createShadowRootHost({ id: page_shadowRootHostComplexUiElementAsClass_4e79, elementsArray: [shadowRootHostUiElement_child] });

      cell.appendChild(shadowRootHostComplexUiElement_parent);
    }
  }
}
