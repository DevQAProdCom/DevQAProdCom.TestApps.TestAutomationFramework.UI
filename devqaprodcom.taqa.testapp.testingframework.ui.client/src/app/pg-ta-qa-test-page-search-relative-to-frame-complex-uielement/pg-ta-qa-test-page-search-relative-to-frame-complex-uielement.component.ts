import { Component, ViewEncapsulation, AfterViewInit, Renderer2 } from '@angular/core';
import { Const } from '../Const';
import { _getShadowRoot } from '@angular/cdk/platform';
import { PgTaQaTestPageSearchBaseComponent } from '../pg-ta-qa-test-page-search-base/pg-ta-qa-test-page-search-base';

@Component({
  selector: 'app-pg-ta-qa-test-page-search-relative-to-frame-complex-uielement',
  templateUrl: './pg-ta-qa-test-page-search-relative-to-frame-complex-uielement.component.html',
  styleUrls: ['./pg-ta-qa-test-page-search-relative-to-frame-complex-uielement.component.css'],
})

export class PgTaQaTestPageSearchRelativeToFrameComplexUiElementComponent extends PgTaQaTestPageSearchBaseComponent implements AfterViewInit {
  constructor(protected renderer: Renderer2) {
    super(renderer); // Call the base class constructor
  }

  Page_Frame_Complex_UiElement_As_Class_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Simple_UiElement_As_Interface;
  Page_Frame_Complex_UiElement_As_Class_Complex_UiElement_As_Class_Header: string = Const.Page_hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Complex_UiElement_As_Class;
  Page_Frame_Complex_UiElement_As_Class_UiElementsList_Of_Simple_UiElements_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_Simple_UiElements_As_Interface;
  Page_Frame_Complex_UiElement_As_Class_UiElementsList_Of_Complex_UiElements_As_Class_Header: string = Const.Page_hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_Complex_UiElements_As_Class;
  Page_Frame_Complex_UiElement_As_Class_Frame_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Simple_UiElement_As_Interface;
  Page_Frame_Complex_UiElement_As_Class_UiElementsList_Of_Frame_Simple_UiElements_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_Frame_Simple_UiElements_As_Interface;
  Page_Frame_Complex_UiElement_As_Class_Frame_Complex_UiElement_As_Class_Frame_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Simple_UiElement_As_Interface;
  Page_Frame_Complex_UiElement_As_Class_ShadowRootHost_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Simple_UiElement_As_Interface;
  Page_Frame_Complex_UiElement_As_Class_UiElementsList_Of_ShadowRootHost_Simple_UiElements_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_ShadowRootHost_Simple_UiElements_As_Interface;
  Page_Frame_Complex_UiElement_As_Class_ShadowRootHost_Complex_UiElement_As_Class_ShadowRootHost_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Simple_UiElement_As_Interface;

  ngAfterViewInit(): void {
    this.add_Page_FrameComplexUiElementAsClass_965d_SimpleUiElementAsInterface_965d();
    this.add_Page_FrameComplexUiElementAsClass_c39d_ComplexUiElementAsClass_c39d();
    this.add_Page_FrameComplexUiElementAsClass_7c15_UiElementsListOfSimpleUiElementsAsInterface_6399();
    this.add_Page_FrameComplexUiElementAsClass_b0fc_UiElementsListOfComplexUiElementsAsClass_47fa();
    this.add_Page_FrameComplexUiElementAsClass_b152_FrameSimpleUiElementAsInterface_b152();
    this.add_Page_FrameComplexUiElementAsClass_50c2_UiElementsListOfFrameSimpleUiElementsAsInterface_50c2();
    this.add_Page_FrameComplexUiElementAsClass_e77c_FrameComplexUiElementAsClass_e77c_FrameSimpleUiElementAsInterface_e77c();
    this.add_Page_FrameComplexUiElementAsClass_d481_ShadowRootHostSimpleUiElementAsInterface_d481();
    this.add_Page_FrameComplexUiElementAsClass_b37b_UiElementsListOfFrameSimpleUiElementsAsInterface_b37b();
    this.add_Page_FrameComplexUiElementAsClass_8acd_ShadowRootHostComplexUiElementAsClass_8acd_ShadowRootHostSimpleUiElementAsInterface_8acd();
  }

  add_Page_FrameComplexUiElementAsClass_965d_SimpleUiElementAsInterface_965d(): void {
    const cell = document.getElementById("cell-page-frameComplexUiElementAsClass-simpleUiElementAsInterface");

    if (cell) {
      const guid_965d = '965d';
      const page_frameComplexUiElementAsClass_965d = Const.page_hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid_965d);
      const page_frameComplexUiElementAsClass_965d_simpleUiElementAsInterface_965d = page_frameComplexUiElementAsClass_965d + Const.hyphenRightArrow + this.getSimpleUiElementAsInterfaceWithId(guid_965d);
      const simpleUiElement_child = this.createButtonWithId(page_frameComplexUiElementAsClass_965d_simpleUiElementAsInterface_965d);
      const frameComplexUiElement_parent = this.createFrame({ id: page_frameComplexUiElementAsClass_965d, elementsArray: [simpleUiElement_child] });

      cell.appendChild(frameComplexUiElement_parent);
    }
  }

  add_Page_FrameComplexUiElementAsClass_c39d_ComplexUiElementAsClass_c39d(): void {
    const cell = document.getElementById("cell-page-frameComplexUiElementAsClass-complexUiElementAsClass");

    if (cell) {
      const guid_c39d = 'c39d';
      const page_frameComplexUiElementAsClass_c39d = Const.page_hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid_c39d);
      const page_frameComplexUiElementAsClass_c39d_complexUiElementAsClass_c39d = page_frameComplexUiElementAsClass_c39d + Const.hyphenRightArrow + this.getComplexUiElementAsClassWithId("c39d");
      const complexUiElement_child = this.createDivWithText(page_frameComplexUiElementAsClass_c39d_complexUiElementAsClass_c39d);

      const frameComplexUiElement_parent = this.createFrame({ id: page_frameComplexUiElementAsClass_c39d, elementsArray: [complexUiElement_child] });

      cell.appendChild(frameComplexUiElement_parent);
    }
  }

  add_Page_FrameComplexUiElementAsClass_7c15_UiElementsListOfSimpleUiElementsAsInterface_6399(): void {
    const cell = document.getElementById("cell-page-frameComplexUiElementAsClass-uiElementsListOfSimpleUiElementsAsInterface");

    if (cell) {
      const page_frameComplexUiElementAsClass_7c15 = Const.page_hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId('7c15');

      const guid_6399 = '6399';
      const page_frameComplexUiElementAsClass_7c15_uiElementsListSimpleUiElementAsInterface_6399_Indx1 = page_frameComplexUiElementAsClass_7c15 + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithId(guid_6399, 1);
      const page_frameComplexUiElementAsClass_7c15_uiElementsListSimpleUiElementAsInterface_6399_Indx2 = page_frameComplexUiElementAsClass_7c15 + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithId(guid_6399, 2);
      const simpleUiElementAsInterface_6399_Indx1 = this.createButtonWithId(page_frameComplexUiElementAsClass_7c15_uiElementsListSimpleUiElementAsInterface_6399_Indx1);
      const simpleUiElementAsInterface_6399_Indx2 = this.createButtonWithId(page_frameComplexUiElementAsClass_7c15_uiElementsListSimpleUiElementAsInterface_6399_Indx2);
      const frameComplexUiElement_parent = this.createFrame({ id: page_frameComplexUiElementAsClass_7c15, elementsArray: [simpleUiElementAsInterface_6399_Indx1, simpleUiElementAsInterface_6399_Indx2] });

      cell.appendChild(frameComplexUiElement_parent);
    }
  }

  add_Page_FrameComplexUiElementAsClass_b0fc_UiElementsListOfComplexUiElementsAsClass_47fa(): void {
    const cell = document.getElementById("cell-page-frameComplexUiElementAsClass-uiElementsListOfComplexUiElementsAsClass");

    if (cell) {
      const page_frameComplexUiElementAsClass_b0fc = Const.page_hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId('b0fc');

      const guid_47fa = '47fa';
      const page_frameComplexUiElementAsClass_b0fc_uiElementsListComplexUiElementAsClass_47fa_Indx1 = page_frameComplexUiElementAsClass_b0fc + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_47fa, 1);
      const page_frameComplexUiElementAsClass_b0fc_uiElementsListComplexUiElementAsClass_47fa_Indx2 = page_frameComplexUiElementAsClass_b0fc + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_47fa, 2);
      const complexUiElementAsClass_47fa_Indx1 = this.createDivWithText(page_frameComplexUiElementAsClass_b0fc_uiElementsListComplexUiElementAsClass_47fa_Indx1);
      const complexUiElementAsClass_47fa_Indx2 = this.createDivWithText(page_frameComplexUiElementAsClass_b0fc_uiElementsListComplexUiElementAsClass_47fa_Indx2);
      const frameComplexUiElement_parent = this.createFrame({ id: page_frameComplexUiElementAsClass_b0fc, elementsArray: [complexUiElementAsClass_47fa_Indx1, complexUiElementAsClass_47fa_Indx2] });

      cell.appendChild(frameComplexUiElement_parent);
    }
  }

  add_Page_FrameComplexUiElementAsClass_b152_FrameSimpleUiElementAsInterface_b152(): void {
    const cell = document.getElementById("cell-page-frameComplexUiElementAsClass-frameSimpleUiElementAsInterface");

    if (cell) {
      const guid_b152 = 'b152';
      const page_frameComplexUiElementAsClass_b152 = Const.page_hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid_b152);
      const page_frameComplexUiElementAsClass_b152_frameSimpleUiElementAsInterface_b152 = page_frameComplexUiElementAsClass_b152 + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid_b152);
      const frameUiElement_child = this.createFrame({ id: page_frameComplexUiElementAsClass_b152_frameSimpleUiElementAsInterface_b152 });

      const frameComplexUiElement_parent = this.createFrame({ id: page_frameComplexUiElementAsClass_b152, elementsArray: [frameUiElement_child] });

      frameComplexUiElement_parent.appendChild(frameUiElement_child);
      cell.appendChild(frameComplexUiElement_parent);
    }
  }

  add_Page_FrameComplexUiElementAsClass_50c2_UiElementsListOfFrameSimpleUiElementsAsInterface_50c2(): void {
    const cell = document.getElementById("cell-page-frameComplexUiElementAsClass-uiElementsListOfFrameSimpleUiElementsAsInterface");

    if (cell) {
      const guid_50c2 = '50c2';
      const page_frameComplexUiElementAsClass_50c2 = Const.page_hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid_50c2);

      const page_frameComplexUiElementAsClass_50c2_frameSimpleUiElementAsInterface_50c2_Indx1 = page_frameComplexUiElementAsClass_50c2 + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid_50c2, 1);
      const page_frameComplexUiElementAsClass_50c2_frameSimpleUiElementAsInterface_50c2_Indx2 = page_frameComplexUiElementAsClass_50c2 + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid_50c2, 2);

      const frameSimpleUiElementAsInterface_50c2_Indx1 = this.createFrame({ id: page_frameComplexUiElementAsClass_50c2_frameSimpleUiElementAsInterface_50c2_Indx1 });
      const frameSimpleUiElementAsInterface_50c2_Indx2 = this.createFrame({ id: page_frameComplexUiElementAsClass_50c2_frameSimpleUiElementAsInterface_50c2_Indx2 });
      const frameComplexUiElement_parent = this.createFrame({ id: page_frameComplexUiElementAsClass_50c2, elementsArray: [frameSimpleUiElementAsInterface_50c2_Indx1, frameSimpleUiElementAsInterface_50c2_Indx2] });

      cell.appendChild(frameComplexUiElement_parent);
    }
  }

  add_Page_FrameComplexUiElementAsClass_e77c_FrameComplexUiElementAsClass_e77c_FrameSimpleUiElementAsInterface_e77c(): void {
    const cell = document.getElementById("cell-page-frameComplexUiElementAsClass-frameComplexUiElementAsClass-frameSimpleUiElementAsInterface");

    if (cell) {
      const guid_e77c = 'e77c';
      const guid_7116 = '7116';

      const page_frameComplexUiElementAsClass_e77c = Const.page_hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid_e77c);
      const page_frameComplexUiElementAsClass_e77c_frameComplexUiElementAsClass_7116 = page_frameComplexUiElementAsClass_e77c + Const.hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid_7116);
      const page_frameComplexUiElementAsClass_e77c_frameComplexUiElementAsClass_7116_frameSimpleUiElementAsInterface_7116 = page_frameComplexUiElementAsClass_e77c_frameComplexUiElementAsClass_7116 + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid_7116);

      const frameUiElement_child = this.createFrameInFrame({ id_frame_parent: page_frameComplexUiElementAsClass_e77c_frameComplexUiElementAsClass_7116, id_frame_child: page_frameComplexUiElementAsClass_e77c_frameComplexUiElementAsClass_7116_frameSimpleUiElementAsInterface_7116 });
      const frameComplexUiElement_parent = this.createFrame({ id: page_frameComplexUiElementAsClass_e77c, elementsArray: [frameUiElement_child] });

      cell.appendChild(frameComplexUiElement_parent);
    }
  }

  add_Page_FrameComplexUiElementAsClass_d481_ShadowRootHostSimpleUiElementAsInterface_d481(): void {
    const cell = document.getElementById("cell-page-frameComplexUiElementAsClass-shadowRootHostSimpleUiElementAsInterface");

    if (cell) {
      const guid_d481 = 'd481';
      const page_frameComplexUiElementAsClass_d481 = Const.page_hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid_d481);
      const page_frameComplexUiElementAsClass_d481_shadowRootHostSimpleUiElementAsInterface_d481 = page_frameComplexUiElementAsClass_d481 + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid_d481);
      const shadowRootHostUiElement_child = this.createShadowRootHost({ id: page_frameComplexUiElementAsClass_d481_shadowRootHostSimpleUiElementAsInterface_d481 });
      const frameComplexUiElement_parent = this.createFrame({ id: page_frameComplexUiElementAsClass_d481, elementsArray: [shadowRootHostUiElement_child] });
      cell.appendChild(frameComplexUiElement_parent);
    }
  }

  add_Page_FrameComplexUiElementAsClass_b37b_UiElementsListOfFrameSimpleUiElementsAsInterface_b37b(): void {
    const cell = document.getElementById("cell-page-frameComplexUiElementAsClass-uiElementsListOfShadowRootHostSimpleUiElementsAsInterface");

    if (cell) {
      const guid_b37b = 'b37b';
      const page_frameComplexUiElementAsClass_b37b = Const.page_hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid_b37b);

      const page_frameComplexUiElementAsClass_b37b_shadowRootHostSimpleUiElementAsInterface_b37b_Indx1 = page_frameComplexUiElementAsClass_b37b + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid_b37b, 1);
      const page_frameComplexUiElementAsClass_b37b_shadowRootHostSimpleUiElementAsInterface_b37b_Indx2 = page_frameComplexUiElementAsClass_b37b + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid_b37b, 2);

      const shadowRootHostSimpleUiElementAsInterface_b37b_Indx1 = this.createShadowRootHost({ id: page_frameComplexUiElementAsClass_b37b_shadowRootHostSimpleUiElementAsInterface_b37b_Indx1 });
      const shadowRootHostSimpleUiElementAsInterface_b37b_Indx2 = this.createShadowRootHost({ id: page_frameComplexUiElementAsClass_b37b_shadowRootHostSimpleUiElementAsInterface_b37b_Indx2 });
      const frameComplexUiElement_parent = this.createFrame({ id: page_frameComplexUiElementAsClass_b37b, elementsArray: [shadowRootHostSimpleUiElementAsInterface_b37b_Indx1, shadowRootHostSimpleUiElementAsInterface_b37b_Indx2] });
      cell.appendChild(frameComplexUiElement_parent);
    }
  }

  add_Page_FrameComplexUiElementAsClass_8acd_ShadowRootHostComplexUiElementAsClass_8acd_ShadowRootHostSimpleUiElementAsInterface_8acd(): void {
    const cell = document.getElementById("cell-page-frameComplexUiElementAsClass-shadowRootHostComplexUiElementAsClass-shadowRootHostSimpleUiElementAsInterface");

    if (cell) {
      const guid_8acd = '8acd';
      const page_frameComplexUiElementAsClass_8acd = Const.page_hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid_8acd);
      const page_frameComplexUiElementAsClass_8acd_ShadowRootHostComplexUiElementAsClass_8acd = page_frameComplexUiElementAsClass_8acd + Const.hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid_8acd);
      const page_frameComplexUiElementAsClass_8acd_ShadowRootHostComplexUiElementAsClass_8acd_ShadowRootHostSimpleUiElementAsInterface_8acd = page_frameComplexUiElementAsClass_8acd_ShadowRootHostComplexUiElementAsClass_8acd + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid_8acd);

      const shadowRootHostUiElement_child = this.createShadowRootHostInShadowRootHost({ id_shadowRootHost_parent: page_frameComplexUiElementAsClass_8acd_ShadowRootHostComplexUiElementAsClass_8acd, id_shadowRootHost_child: page_frameComplexUiElementAsClass_8acd_ShadowRootHostComplexUiElementAsClass_8acd_ShadowRootHostSimpleUiElementAsInterface_8acd });
      const frameComplexUiElement_parent = this.createFrame({ id: page_frameComplexUiElementAsClass_8acd, elementsArray: [shadowRootHostUiElement_child] });

      cell.appendChild(frameComplexUiElement_parent);
    }
  }
}
