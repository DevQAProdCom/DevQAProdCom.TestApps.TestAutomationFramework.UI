import { Component, ViewEncapsulation, AfterViewInit, Renderer2 } from '@angular/core';
import { Const } from '../Const';
import { _getShadowRoot } from '@angular/cdk/platform';
import { PgTaQaTestPageSearchBaseComponent } from '../pg-ta-qa-test-page-search-base/pg-ta-qa-test-page-search-base';

@Component({
  selector: 'app-pg-ta-qa-test-page-search-relative-to-complex-uielement',
  templateUrl: './pg-ta-qa-test-page-search-relative-to-complex-uielement.component.html',
  styleUrls: ['./pg-ta-qa-test-page-search-relative-to-complex-uielement.component.css'],
})

export class PgTaQaTestPageSearchRelativeToComplexUiElementComponent extends PgTaQaTestPageSearchBaseComponent implements AfterViewInit {
  constructor(protected renderer: Renderer2) {
    super(renderer); // Call the base class constructor
  }

  Page_Complex_UiElement_As_Class_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Simple_UiElement_As_Interface;
  Page_Complex_UiElement_As_Class_Complex_UiElement_As_Class_Header: string = Const.Page_hyphenRightArrow + Const.Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Complex_UiElement_As_Class;
  Page_Complex_UiElement_As_Class_UiElementsList_Of_Simple_UiElements_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_Simple_UiElements_As_Interface;
  Page_Complex_UiElement_As_Class_UiElementsList_Of_Complex_UiElements_As_Class_Header: string = Const.Page_hyphenRightArrow + Const.Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_Complex_UiElements_As_Class;
  Page_Complex_UiElement_As_Class_Frame_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Simple_UiElement_As_Interface;
  Page_Complex_UiElement_As_Class_UiElementsList_Of_Frame_Simple_UiElements_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_Frame_Simple_UiElements_As_Interface;
  Page_Complex_UiElement_As_Class_Frame_Complex_UiElement_As_Class_Frame_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Simple_UiElement_As_Interface;
  Page_Complex_UiElement_As_Class_ShadowRootHost_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Simple_UiElement_As_Interface;
  Page_Complex_UiElement_As_Class_UiElementsList_Of_ShadowRootHost_Simple_UiElements_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_ShadowRootHost_Simple_UiElements_As_Interface;
  Page_Complex_UiElement_As_Class_ShadowRootHost_Complex_UiElement_As_Class_ShadowRootHost_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Simple_UiElement_As_Interface;


  ngAfterViewInit(): void {
    this.add_Page_ComplexUiElementAsClass_86ea_SimpleUiElementAsInterface_86ea();
    this.add_Page_ComplexUiElementAsClass_0d51_ComplexUiElementAsClass_fd65();
    this.add_Page_ComplexUiElementAsClass_576e_UiElementsListOfSimpleUiElementsAsInterface_e141();
    this.add_Page_ComplexUiElementAsClass_44a5_UiElementsListOfComplexUiElementsAsClass_b0d2();
    this.add_Page_ComplexUiElementAsClass_cd75_FrameSimpleUiElementAsInterface_cd75();
    this.add_Page_ComplexUiElementAsClass_030a_UiElementsListOfFrameSimpleUiElementsAsInterface_030a();
    this.add_Page_ComplexUiElementAsClass_5905_FrameComplexUiElementAsClass_5905_FrameSimpleUiElementAsInterface_5905();
    this.add_Page_ComplexUiElementAsClass_7275_ShadowRootHostSimpleUiElementAsInterface_7275();
    this.add_Page_ComplexUiElementAsClass_8939_UiElementsListOfFrameSimpleUiElementsAsInterface_8939();
    this.add_Page_ComplexUiElementAsClass_4f49_ShadowRootHostComplexUiElementAsClass_4f49_ShadowRootHostSimpleUiElementAsInterface_4f49();
  }

  add_Page_ComplexUiElementAsClass_86ea_SimpleUiElementAsInterface_86ea(): void {
    const cell = document.getElementById("cell-page-complexUiElementAsClass-simpleUiElementAsInterface");

    if (cell) {
      const guid_86ea = '86ea';
      const page_complexUiElementAsClass_86ea = Const.page_hyphenRightArrow + this.getComplexUiElementAsClassWithId(guid_86ea);
      const page_complexUiElementAsClass_86ea_simpleUiElementAsInterface_86ea = page_complexUiElementAsClass_86ea + Const.hyphenRightArrow + this.getSimpleUiElementAsInterfaceWithId(guid_86ea);
      const complexUiElement_parent = this.createDiv(page_complexUiElementAsClass_86ea);
      const simpleUiElement_child = this.createButtonWithId(page_complexUiElementAsClass_86ea_simpleUiElementAsInterface_86ea);

      complexUiElement_parent.appendChild(simpleUiElement_child);
      cell.appendChild(complexUiElement_parent);
    }
  }

  add_Page_ComplexUiElementAsClass_0d51_ComplexUiElementAsClass_fd65(): void {
    const cell = document.getElementById("cell-page-complexUiElementAsClass-complexUiElementAsClass");

    if (cell) {
      const guid_0d51 = '0d51';
      const page_complexUiElementAsClass_0d51 = Const.page_hyphenRightArrow + this.getComplexUiElementAsClassWithId(guid_0d51);
      const page_complexUiElementAsClass_0d51_simpleUiElementAsInterface_fd65 = page_complexUiElementAsClass_0d51 + Const.hyphenRightArrow + this.getComplexUiElementAsClassWithId("fd65");

      const complexUiElement_parent = this.createDiv(page_complexUiElementAsClass_0d51);
      const complexUiElement_child = this.createDivWithText(page_complexUiElementAsClass_0d51_simpleUiElementAsInterface_fd65);

      complexUiElement_parent.appendChild(complexUiElement_child);
      cell.appendChild(complexUiElement_parent);
    }
  }

  add_Page_ComplexUiElementAsClass_576e_UiElementsListOfSimpleUiElementsAsInterface_e141(): void {
    const cell = document.getElementById("cell-page-complexUiElementAsClass-uiElementsListOfSimpleUiElementsAsInterface");

    if (cell) {
      const page_complexUiElementAsClass_576e = Const.page_hyphenRightArrow + this.getComplexUiElementAsClassWithId('576e');

      const guid_e141 = 'e141';
      const page_complexUiElementAsClass_576e_uiElementsListSimpleUiElementAsInterface_e141_Indx1 = page_complexUiElementAsClass_576e + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithId(guid_e141, 1);
      const page_complexUiElementAsClass_576e_uiElementsListSimpleUiElementAsInterface_e141_Indx2 = page_complexUiElementAsClass_576e + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithId(guid_e141, 2);


      const complexUiElement_parent = this.createDiv(page_complexUiElementAsClass_576e);
      const simpleUiElementAsInterface_e141_Indx1 = this.createButtonWithId(page_complexUiElementAsClass_576e_uiElementsListSimpleUiElementAsInterface_e141_Indx1);
      const simpleUiElementAsInterface_e141_Indx2 = this.createButtonWithId(page_complexUiElementAsClass_576e_uiElementsListSimpleUiElementAsInterface_e141_Indx2);

      complexUiElement_parent.appendChild(simpleUiElementAsInterface_e141_Indx1);
      complexUiElement_parent.appendChild(simpleUiElementAsInterface_e141_Indx2);

      cell.appendChild(complexUiElement_parent);
    }
  }

  add_Page_ComplexUiElementAsClass_44a5_UiElementsListOfComplexUiElementsAsClass_b0d2(): void {
    const cell = document.getElementById("cell-page-complexUiElementAsClass-uiElementsListOfComplexUiElementsAsClass");

    if (cell) {
      const page_complexUiElementAsClass_44a5 = Const.page_hyphenRightArrow + this.getComplexUiElementAsClassWithId('44a5');

      const guid_b0d2 = 'b0d2';
      const page_complexUiElementAsClass_44a5_uiElementsListComplexUiElementAsClass_b0d2_Indx1 = page_complexUiElementAsClass_44a5 + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_b0d2, 1);
      const page_complexUiElementAsClass_44a5_uiElementsListComplexUiElementAsClass_b0d2_Indx2 = page_complexUiElementAsClass_44a5 + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_b0d2, 2);


      const complexUiElement_parent = this.createDiv(page_complexUiElementAsClass_44a5);
      const complexUiElementAsClass_b0d2_Indx1 = this.createDivWithText(page_complexUiElementAsClass_44a5_uiElementsListComplexUiElementAsClass_b0d2_Indx1);
      const complexUiElementAsClass_b0d2_Indx2 = this.createDivWithText(page_complexUiElementAsClass_44a5_uiElementsListComplexUiElementAsClass_b0d2_Indx2);

      complexUiElement_parent.appendChild(complexUiElementAsClass_b0d2_Indx1);
      complexUiElement_parent.appendChild(complexUiElementAsClass_b0d2_Indx2);

      cell.appendChild(complexUiElement_parent);
    }
  }

  add_Page_ComplexUiElementAsClass_cd75_FrameSimpleUiElementAsInterface_cd75(): void {
    const cell = document.getElementById("cell-page-complexUiElementAsClass-frameSimpleUiElementAsInterface");

    if (cell) {
      const guid_cd75 = 'cd75';
      const page_complexUiElementAsClass_cd75 = Const.page_hyphenRightArrow + this.getComplexUiElementAsClassWithId(guid_cd75);
      const page_complexUiElementAsClass_cd75_frameSimpleUiElementAsInterface_cd75 = page_complexUiElementAsClass_cd75 + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid_cd75);
      const complexUiElement_parent = this.createDiv(page_complexUiElementAsClass_cd75);
      const frameUiElement_child = this.createFrame({ id: page_complexUiElementAsClass_cd75_frameSimpleUiElementAsInterface_cd75 });

      complexUiElement_parent.appendChild(frameUiElement_child);
      cell.appendChild(complexUiElement_parent);
    }
  }

  add_Page_ComplexUiElementAsClass_030a_UiElementsListOfFrameSimpleUiElementsAsInterface_030a(): void {
    const cell = document.getElementById("cell-page-complexUiElementAsClass-uiElementsListOfFrameSimpleUiElementsAsInterface");

    if (cell) {
      const guid_030a = '030a';
      const page_complexUiElementAsClass_030a = Const.page_hyphenRightArrow + this.getComplexUiElementAsClassWithId(guid_030a);
      const complexUiElement_parent = this.createDiv(page_complexUiElementAsClass_030a);

      const page_complexUiElementAsClass_030a_frameSimpleUiElementAsInterface_030a_Indx1 = page_complexUiElementAsClass_030a + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid_030a, 1);
      const page_complexUiElementAsClass_030a_frameSimpleUiElementAsInterface_030a_Indx2 = page_complexUiElementAsClass_030a + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid_030a, 2);

      const frameSimpleUiElementAsInterface_030a_Indx1 = this.createFrame({ id: page_complexUiElementAsClass_030a_frameSimpleUiElementAsInterface_030a_Indx1 });
      const frameSimpleUiElementAsInterface_030a_Indx2 = this.createFrame({ id: page_complexUiElementAsClass_030a_frameSimpleUiElementAsInterface_030a_Indx2 });

      complexUiElement_parent.appendChild(frameSimpleUiElementAsInterface_030a_Indx1);
      complexUiElement_parent.appendChild(frameSimpleUiElementAsInterface_030a_Indx2);
      cell.appendChild(complexUiElement_parent);
    }
  }

  add_Page_ComplexUiElementAsClass_5905_FrameComplexUiElementAsClass_5905_FrameSimpleUiElementAsInterface_5905(): void {
    const cell = document.getElementById("cell-page-complexUiElementAsClass-frameComplexUiElementAsClass-frameSimpleUiElementAsInterface");

    if (cell) {
      const guid_5905 = '5905';
      const page_complexUiElementAsClass_5905 = Const.page_hyphenRightArrow + this.getComplexUiElementAsClassWithId(guid_5905);
      const page_complexUiElementAsClass_5905_frameComplexUiElementAsClass_5905 = page_complexUiElementAsClass_5905 + Const.hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid_5905);
      const page_complexUiElementAsClass_5905_frameComplexUiElementAsClass_5905_frameSimpleUiElementAsInterface_5905 = page_complexUiElementAsClass_5905_frameComplexUiElementAsClass_5905 + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid_5905);

      const complexUiElement_parent = this.createDiv(page_complexUiElementAsClass_5905);
      const frameUiElement_child = this.createFrameInFrame({ id_frame_parent: page_complexUiElementAsClass_5905_frameComplexUiElementAsClass_5905, id_frame_child: page_complexUiElementAsClass_5905_frameComplexUiElementAsClass_5905_frameSimpleUiElementAsInterface_5905 });

      complexUiElement_parent.appendChild(frameUiElement_child);
      cell.appendChild(complexUiElement_parent);
    }
  }

  add_Page_ComplexUiElementAsClass_7275_ShadowRootHostSimpleUiElementAsInterface_7275(): void {
    const cell = document.getElementById("cell-page-complexUiElementAsClass-shadowRootHostSimpleUiElementAsInterface");

    if (cell) {
      const guid_7275 = '7275';
      const page_complexUiElementAsClass_7275 = Const.page_hyphenRightArrow + this.getComplexUiElementAsClassWithId(guid_7275);
      const page_complexUiElementAsClass_7275_shadowRootHostSimpleUiElementAsInterface_7275 = page_complexUiElementAsClass_7275 + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid_7275);
      const complexUiElement_parent = this.createDiv(page_complexUiElementAsClass_7275);
      const shadowRootHostUiElement_child = this.createShadowRootHost({ id: page_complexUiElementAsClass_7275_shadowRootHostSimpleUiElementAsInterface_7275 });

      complexUiElement_parent.appendChild(shadowRootHostUiElement_child);
      cell.appendChild(complexUiElement_parent);
    }
  }

  add_Page_ComplexUiElementAsClass_8939_UiElementsListOfFrameSimpleUiElementsAsInterface_8939(): void {
    const cell = document.getElementById("cell-page-complexUiElementAsClass-uiElementsListOfShadowRootHostSimpleUiElementsAsInterface");

    if (cell) {
      const guid_8939 = '8939';
      const page_complexUiElementAsClass_8939 = Const.page_hyphenRightArrow + this.getComplexUiElementAsClassWithId(guid_8939);
      const complexUiElement_parent = this.createDiv(page_complexUiElementAsClass_8939);

      const page_complexUiElementAsClass_8939_shadowRootHostSimpleUiElementAsInterface_8939_Indx1 = page_complexUiElementAsClass_8939 + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid_8939, 1);
      const page_complexUiElementAsClass_8939_shadowRootHostSimpleUiElementAsInterface_8939_Indx2 = page_complexUiElementAsClass_8939 + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid_8939, 2);

      const shadowRootHostSimpleUiElementAsInterface_8939_Indx1 = this.createShadowRootHost({ id: page_complexUiElementAsClass_8939_shadowRootHostSimpleUiElementAsInterface_8939_Indx1 });
      const shadowRootHostSimpleUiElementAsInterface_8939_Indx2 = this.createShadowRootHost({ id: page_complexUiElementAsClass_8939_shadowRootHostSimpleUiElementAsInterface_8939_Indx2 });

      complexUiElement_parent.appendChild(shadowRootHostSimpleUiElementAsInterface_8939_Indx1);
      complexUiElement_parent.appendChild(shadowRootHostSimpleUiElementAsInterface_8939_Indx2);
      cell.appendChild(complexUiElement_parent);
    }
  }

  add_Page_ComplexUiElementAsClass_4f49_ShadowRootHostComplexUiElementAsClass_4f49_ShadowRootHostSimpleUiElementAsInterface_4f49(): void {
    const cell = document.getElementById("cell-page-complexUiElementAsClass-shadowRootHostComplexUiElementAsClass-shadowRootHostSimpleUiElementAsInterface");

    if (cell) {
      const guid_4f49 = '4f49';
      const page_complexUiElementAsClass_4f49 = Const.page_hyphenRightArrow + this.getComplexUiElementAsClassWithId(guid_4f49);
      const page_complexUiElementAsClass_4f49_ShadowRootHostComplexUiElementAsClass_4f49 = page_complexUiElementAsClass_4f49 + Const.hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid_4f49);
      const page_complexUiElementAsClass_4f49_ShadowRootHostComplexUiElementAsClass_4f49_ShadowRootHostSimpleUiElementAsInterface_4f49 = page_complexUiElementAsClass_4f49_ShadowRootHostComplexUiElementAsClass_4f49 + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid_4f49);

      const complexUiElement_parent = this.createDiv(page_complexUiElementAsClass_4f49);
      const ShadowRootHostUiElement_child = this.createShadowRootHostInShadowRootHost({ id_shadowRootHost_parent: page_complexUiElementAsClass_4f49_ShadowRootHostComplexUiElementAsClass_4f49, id_shadowRootHost_child: page_complexUiElementAsClass_4f49_ShadowRootHostComplexUiElementAsClass_4f49_ShadowRootHostSimpleUiElementAsInterface_4f49 });

      complexUiElement_parent.appendChild(ShadowRootHostUiElement_child);
      cell.appendChild(complexUiElement_parent);
    }
  }
}
