import { Component, ViewEncapsulation, AfterViewInit, Renderer2 } from '@angular/core';
import { Const } from '../Const';
import { _getShadowRoot } from '@angular/cdk/platform';
import { PgTaQaTestPageSearchBaseComponent } from '../pg-ta-qa-test-page-search-base/pg-ta-qa-test-page-search-base';

@Component({
  selector: 'app-pg-ta-qa-test-page-search-relative-to-2sr-complex-uielements',
  templateUrl: './pg-ta-qa-test-page-search-relative-to-2sr-complex-uielements.component.html',
  styleUrls: ['./pg-ta-qa-test-page-search-relative-to-2sr-complex-uielements.component.css'],
})

export class PgTaQaTestPageSearchRelativeTo2ShadowRootHostsComplexUiElementsComponent extends PgTaQaTestPageSearchBaseComponent implements AfterViewInit {
  constructor(protected renderer: Renderer2) {
    super(renderer); // Call the base class constructor
  }

  Page_ShadowRootHost_Complex_UiElement_As_Class_ShadowRootHost_Complex_UiElement_As_Class_Simple_UiElement_As_Interface_Header: string
    = Const.Page_hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Simple_UiElement_As_Interface;

  Page_ShadowRootHost_Complex_UiElement_As_Class_ShadowRootHost_Complex_UiElement_As_Class_Complex_UiElement_As_Class_Header: string
    = Const.Page_hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Complex_UiElement_As_Class;

  Page_ShadowRootHost_Complex_UiElement_As_Class_ShadowRootHost_Complex_UiElement_As_Class_UiElementsList_Of_Simple_UiElements_As_Interface_Header: string
    = Const.Page_hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_Simple_UiElements_As_Interface;

  Page_ShadowRootHost_Complex_UiElement_As_Class_ShadowRootHost_Complex_UiElement_As_Class_UiElementsList_Of_Complex_UiElements_As_Class_Header: string
    = Const.Page_hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_Complex_UiElements_As_Class;

  Page_ShadowRootHost_Complex_UiElement_As_Class_ShadowRootHost_Complex_UiElement_As_Class_Frame_Simple_UiElement_As_Interface_Header: string
    = Const.Page_hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Simple_UiElement_As_Interface;

  Page_ShadowRootHost_Complex_UiElement_As_Class_ShadowRootHost_Complex_UiElement_As_Class_UiElementsList_Of_Frame_Simple_UiElements_As_Interface_Header: string
    = Const.Page_hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_Frame_Simple_UiElements_As_Interface;

  Page_ShadowRootHost_Complex_UiElement_As_Class_ShadowRootHost_Complex_UiElement_As_Class_Frame_Complex_UiElement_As_Class_Frame_Simple_UiElement_As_Interface_Header: string
    = Const.Page_hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Simple_UiElement_As_Interface;

  Page_ShadowRootHost_Complex_UiElement_As_Class_ShadowRootHost_Complex_UiElement_As_Class_ShadowRootHost_Simple_UiElement_As_Interface_Header: string
    = Const.Page_hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Simple_UiElement_As_Interface;

  Page_ShadowRootHost_Complex_UiElement_As_Class_ShadowRootHost_Complex_UiElement_As_Class_UiElementsList_Of_ShadowRootHost_Simple_UiElements_As_Interface_Header: string
    = Const.Page_hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_ShadowRootHost_Simple_UiElements_As_Interface;

  Page_ShadowRootHost_Complex_UiElement_As_Class_ShadowRootHost_Complex_UiElement_As_Class_ShadowRootHost_Complex_UiElement_As_Class_ShadowRootHost_Simple_UiElement_As_Interface_Header: string
    = Const.Page_hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Simple_UiElement_As_Interface;

  ngAfterViewInit(): void {
    this.add_Page_ShadowRootHostComplexUiElementAsClass_d304_ShadowRootHostComplexUiElementAsClass_14e6_SimpleUiElementAsInterface_14e6();
    this.add_Page_ShadowRootHostComplexUiElementAsClass_a95f_ShadowRootHostComplexUiElementAsClass_4463_ComplexUiElementAsClass_4463();
    this.add_Page_ShadowRootHostComplexUiElementAsClass_9b04_ShadowRootHostComplexUiElementAsClass_c24c_UiElementsListOfSimpleUiElementsAsInterface_5ddd();
    this.add_Page_ShadowRootHostComplexUiElementAsClass_95c0_ShadowRootHostComplexUiElementAsClass_074a_UiElementsListOfComplexUiElementsAsClass_3503();

    this.add_Page_ShadowRootHostComplexUiElementAsClass_5621_ShadowRootHostComplexUiElementAsClass_4853_FrameSimpleUiElementAsInterface_4853();
    this.add_Page_ShadowRootHostComplexUiElementAsClass_6c2b_Page_ShadowRootHostComplexUiElementAsClass_512f_UiElementsListOfFrameSimpleUiElementsAsInterface_512f();
    this.add_Page_ShadowRootHostComplexUiElementAsClass_8237_Page_ShadowRootHostComplexUiElementAsClass_5a5b_FrameComplexUiElementAsClass_5a5b_FrameSimpleUiElementAsInterface_5a5b();

    this.add_Page_ShadowRootHostComplexUiElementAsClass_ShadowRootHostComplexUiElementAsClass_ShadowRootHostSimpleUiElementAsInterface();
    this.add_Page_ShadowRootHostComplexUiElementAsClass_f929_ShadowRootHostComplexUiElementAsClass_733f_UiElementsListOfShadowRootHostSimpleUiElementsAsInterface_733f();
    this.add_Page_ShadowRootHostComplexUiElementAsClass_ShadowRootHostComplexUiElementAsClass_ShadowRootHostComplexUiElementAsClass_ShadowRootHostSimpleUiElementAsInterface();
  }

  add_Page_ShadowRootHostComplexUiElementAsClass_d304_ShadowRootHostComplexUiElementAsClass_14e6_SimpleUiElementAsInterface_14e6(): void {
    const cell = document.getElementById("cell-page-shadowRootHostComplexUiElementAsClass-shadowRootHostComplexUiElementAsClass-simpleUiElementAsInterface");

    if (cell) {
      const guid_14e6 = '14e6';
      const page_shadowRootHostComplexUiElementAsClass_d304 = Const.page_hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId('d304');
      const page_shadowRootHostComplexUiElementAsClass_d304_shadowRootHostComplexUiElementAsClass_14e6 = page_shadowRootHostComplexUiElementAsClass_d304 + Const.hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid_14e6);
      const page_shadowRootHostComplexUiElementAsClass_d304_shadowRootHostComplexUiElementAsClass_14e6_simpleUiElementAsInterface_14e6 = page_shadowRootHostComplexUiElementAsClass_d304_shadowRootHostComplexUiElementAsClass_14e6 + Const.hyphenRightArrow + this.getSimpleUiElementAsInterfaceWithId(guid_14e6);

      const simpleUiElement_child = this.createButtonWithId(page_shadowRootHostComplexUiElementAsClass_d304_shadowRootHostComplexUiElementAsClass_14e6_simpleUiElementAsInterface_14e6);
      const shadowRootHost_in_shadowRootHost = this.createShadowRootHostInShadowRootHost({
        id_shadowRootHost_parent: page_shadowRootHostComplexUiElementAsClass_d304,
        id_shadowRootHost_child: page_shadowRootHostComplexUiElementAsClass_d304_shadowRootHostComplexUiElementAsClass_14e6,
        elementsArray_shadowRootHost_child: [simpleUiElement_child]
      });

      cell.appendChild(shadowRootHost_in_shadowRootHost);
    }
  }

  add_Page_ShadowRootHostComplexUiElementAsClass_a95f_ShadowRootHostComplexUiElementAsClass_4463_ComplexUiElementAsClass_4463(): void {
    const cell = document.getElementById("cell-page-shadowRootHostComplexUiElementAsClass-shadowRootHostComplexUiElementAsClass-complexUiElementAsClass");

    if (cell) {
      const guid_4463 = '4463';
      const page_shadowRootHostComplexUiElementAsClass_a95f = Const.page_hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId('a95f');
      const page_shadowRootHostComplexUiElementAsClass_a95f_shadowRootHostComplexUiElementAsClass_4463 = page_shadowRootHostComplexUiElementAsClass_a95f + Const.hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid_4463);
      const page_shadowRootHostComplexUiElementAsClass_a95f_shadowRootHostComplexUiElementAsClass_4463_simpleUiElementAsInterface_4463 = page_shadowRootHostComplexUiElementAsClass_a95f_shadowRootHostComplexUiElementAsClass_4463 + Const.hyphenRightArrow + this.getComplexUiElementAsClassWithId(guid_4463);

      const simpleUiElement_child = this.createDivWithText(page_shadowRootHostComplexUiElementAsClass_a95f_shadowRootHostComplexUiElementAsClass_4463_simpleUiElementAsInterface_4463);
      const shadowRootHost_in_shadowRootHost = this.createShadowRootHostInShadowRootHost({
        id_shadowRootHost_parent: page_shadowRootHostComplexUiElementAsClass_a95f,
        id_shadowRootHost_child: page_shadowRootHostComplexUiElementAsClass_a95f_shadowRootHostComplexUiElementAsClass_4463,
        elementsArray_shadowRootHost_child: [simpleUiElement_child]
      });

      cell.appendChild(shadowRootHost_in_shadowRootHost);
    }
  }

  add_Page_ShadowRootHostComplexUiElementAsClass_9b04_ShadowRootHostComplexUiElementAsClass_c24c_UiElementsListOfSimpleUiElementsAsInterface_5ddd(): void {
    const cell = document.getElementById("cell-page-shadowRootHostComplexUiElementAsClass-shadowRootHostComplexUiElementAsClass-uiElementsListOfSimpleUiElementsAsInterface");

    if (cell) {
      const guid_5ddd = '5ddd';
      const page_shadowRootHostComplexUiElementAsClass_9b04 = Const.page_hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId('9b04');
      const page_shadowRootHostComplexUiElementAsClass_9b04_shadowRootHostComplexUiElementAsClass_c24c = page_shadowRootHostComplexUiElementAsClass_9b04 + Const.hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId('c24c');

      const page_shadowRootHostComplexUiElementAsClass_9b04_shadowRootHostComplexUiElementAsClass_c24c_uiElementsListSimpleUiElementAsInterface_5ddd_Indx1 =
        page_shadowRootHostComplexUiElementAsClass_9b04_shadowRootHostComplexUiElementAsClass_c24c + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithId(guid_5ddd, 1);
      const page_shadowRootHostComplexUiElementAsClass_9b04_shadowRootHostComplexUiElementAsClass_c24c_uiElementsListSimpleUiElementAsInterface_5ddd_Indx2 =
        page_shadowRootHostComplexUiElementAsClass_9b04_shadowRootHostComplexUiElementAsClass_c24c + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithId(guid_5ddd, 2);

      const simpleUiElementAsInterface_5ddd_Indx1 = this.createButtonWithId(page_shadowRootHostComplexUiElementAsClass_9b04_shadowRootHostComplexUiElementAsClass_c24c_uiElementsListSimpleUiElementAsInterface_5ddd_Indx1);
      const simpleUiElementAsInterface_5ddd_Indx2 = this.createButtonWithId(page_shadowRootHostComplexUiElementAsClass_9b04_shadowRootHostComplexUiElementAsClass_c24c_uiElementsListSimpleUiElementAsInterface_5ddd_Indx2);

      const shadowRootHost_in_shadowRootHost = this.createShadowRootHostInShadowRootHost({
        id_shadowRootHost_parent: page_shadowRootHostComplexUiElementAsClass_9b04,
        id_shadowRootHost_child: page_shadowRootHostComplexUiElementAsClass_9b04_shadowRootHostComplexUiElementAsClass_c24c,
        elementsArray_shadowRootHost_child: [simpleUiElementAsInterface_5ddd_Indx1, simpleUiElementAsInterface_5ddd_Indx2]
      });

      cell.appendChild(shadowRootHost_in_shadowRootHost);
    }
  }

  add_Page_ShadowRootHostComplexUiElementAsClass_95c0_ShadowRootHostComplexUiElementAsClass_074a_UiElementsListOfComplexUiElementsAsClass_3503(): void {
    const cell = document.getElementById("cell-page-shadowRootHostComplexUiElementAsClass-shadowRootHostComplexUiElementAsClass-uiElementsListOfComplexUiElementsAsClass");

    if (cell) {

      const guid_3503 = '3503';
      const page_shadowRootHostComplexUiElementAsClass_95c0 = Const.page_hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId('95c0');
      const page_shadowRootHostComplexUiElementAsClass_95c0_shadowRootHostComplexUiElementAsClass_074a = page_shadowRootHostComplexUiElementAsClass_95c0 + Const.hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId('074a');

      const page_shadowRootHostComplexUiElementAsClass_95c0_shadowRootHostComplexUiElementAsClass_074a_uiElementsListComplexUiElementAsClass_3503_Indx1 =
        page_shadowRootHostComplexUiElementAsClass_95c0_shadowRootHostComplexUiElementAsClass_074a + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_3503, 1);
      const page_shadowRootHostComplexUiElementAsClass_95c0_shadowRootHostComplexUiElementAsClass_074a_uiElementsListComplexUiElementAsClass_3503_Indx2 =
        page_shadowRootHostComplexUiElementAsClass_95c0_shadowRootHostComplexUiElementAsClass_074a + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_3503, 2);

      const complexUiElementAsClass_3503_Indx1 = this.createButtonWithId(page_shadowRootHostComplexUiElementAsClass_95c0_shadowRootHostComplexUiElementAsClass_074a_uiElementsListComplexUiElementAsClass_3503_Indx1);
      const complexUiElementAsClass_3503_Indx2 = this.createButtonWithId(page_shadowRootHostComplexUiElementAsClass_95c0_shadowRootHostComplexUiElementAsClass_074a_uiElementsListComplexUiElementAsClass_3503_Indx2);

      const shadowRootHost_in_shadowRootHost = this.createShadowRootHostInShadowRootHost({
        id_shadowRootHost_parent: page_shadowRootHostComplexUiElementAsClass_95c0,
        id_shadowRootHost_child: page_shadowRootHostComplexUiElementAsClass_95c0_shadowRootHostComplexUiElementAsClass_074a,
        elementsArray_shadowRootHost_child: [complexUiElementAsClass_3503_Indx1, complexUiElementAsClass_3503_Indx2]
      });

      cell.appendChild(shadowRootHost_in_shadowRootHost);
    }
  }

  add_Page_ShadowRootHostComplexUiElementAsClass_5621_ShadowRootHostComplexUiElementAsClass_4853_FrameSimpleUiElementAsInterface_4853(): void {
    const cell = document.getElementById("cell-page-shadowRootHostComplexUiElementAsClass-shadowRootHostComplexUiElementAsClass-frameSimpleUiElementAsInterface");

    if (cell) {
      const guid_4853 = '4853';
      const page_shadowRootHostComplexUiElementAsClass_5621 = Const.page_hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId('5621');
      const page_shadowRootHostComplexUiElementAsClass_5621_shadowRootHostComplexUiElementAsClass_4853 = page_shadowRootHostComplexUiElementAsClass_5621 + Const.hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid_4853);
      const page_shadowRootHostComplexUiElementAsClass_5621_shadowRootHostComplexUiElementAsClass_4853_frameSimpleUiElementAsInterface_4853 = page_shadowRootHostComplexUiElementAsClass_5621_shadowRootHostComplexUiElementAsClass_4853 + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid_4853);

      const frame = this.createFrame({ id: page_shadowRootHostComplexUiElementAsClass_5621_shadowRootHostComplexUiElementAsClass_4853_frameSimpleUiElementAsInterface_4853 });
      const shadowRootHost_in_shadowRootHost = this.createShadowRootHostInShadowRootHost({
        id_shadowRootHost_parent: page_shadowRootHostComplexUiElementAsClass_5621,
        id_shadowRootHost_child: page_shadowRootHostComplexUiElementAsClass_5621_shadowRootHostComplexUiElementAsClass_4853,
        elementsArray_shadowRootHost_child: [frame]
      });

      cell.appendChild(shadowRootHost_in_shadowRootHost);
    }
  }

  add_Page_ShadowRootHostComplexUiElementAsClass_6c2b_Page_ShadowRootHostComplexUiElementAsClass_512f_UiElementsListOfFrameSimpleUiElementsAsInterface_512f(): void {
    const cell = document.getElementById("cell-page-shadowRootHostComplexUiElementAsClass-shadowRootHostComplexUiElementAsClass-uiElementsListOfShadowRootHostSimpleUiElementsAsInterface");

    if (cell) {
      const guid_512f = '512f';
      const page_shadowRootHostComplexUiElementAsClass_6c2b = Const.page_hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId('6c2b');
      const page_shadowRootHostComplexUiElementAsClass_6c2b_shadowRootHostComplexUiElementAsClass_512f = page_shadowRootHostComplexUiElementAsClass_6c2b + Const.hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId('512f');

      const page_shadowRootHostComplexUiElementAsClass_6c2b_shadowRootHostComplexUiElementAsClass_512f_uiElementsListFrameSimpleUiElementAsInterface_512f_Indx1 =
        page_shadowRootHostComplexUiElementAsClass_6c2b_shadowRootHostComplexUiElementAsClass_512f + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid_512f, 1);
      const page_shadowRootHostComplexUiElementAsClass_6c2b_shadowRootHostComplexUiElementAsClass_512f_uiElementsListFrameSimpleUiElementAsInterface_512f_Indx2 =
        page_shadowRootHostComplexUiElementAsClass_6c2b_shadowRootHostComplexUiElementAsClass_512f + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid_512f, 2);

      const frame_512f_Indx1 = this.createFrame({ id: page_shadowRootHostComplexUiElementAsClass_6c2b_shadowRootHostComplexUiElementAsClass_512f_uiElementsListFrameSimpleUiElementAsInterface_512f_Indx1 });
      const frame_512f_Indx2 = this.createFrame({ id: page_shadowRootHostComplexUiElementAsClass_6c2b_shadowRootHostComplexUiElementAsClass_512f_uiElementsListFrameSimpleUiElementAsInterface_512f_Indx2 });

      const shadowRootHost_in_shadowRootHost = this.createShadowRootHostInShadowRootHost({
        id_shadowRootHost_parent: page_shadowRootHostComplexUiElementAsClass_6c2b,
        id_shadowRootHost_child: page_shadowRootHostComplexUiElementAsClass_6c2b_shadowRootHostComplexUiElementAsClass_512f,
        elementsArray_shadowRootHost_child: [frame_512f_Indx1, frame_512f_Indx2]
      });

      cell.appendChild(shadowRootHost_in_shadowRootHost);
    }
  }

  add_Page_ShadowRootHostComplexUiElementAsClass_8237_Page_ShadowRootHostComplexUiElementAsClass_5a5b_FrameComplexUiElementAsClass_5a5b_FrameSimpleUiElementAsInterface_5a5b(): void {
    const cell = document.getElementById("cell-page-shadowRootHostComplexUiElementAsClass-shadowRootHostComplexUiElementAsClass-frameComplexUiElementAsClass-frameSimpleUiElementAsInterface");

    if (cell) {
      const guid_5a5b = '5a5b';
      const page_shadowRootHostComplexUiElementAsClass_8237 = Const.page_hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId('8237');
      const page_shadowRootHostComplexUiElementAsClass_8237_shadowRootHostComplexUiElementAsClass_5a5b = page_shadowRootHostComplexUiElementAsClass_8237 + Const.hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid_5a5b);

      const page_shadowRootHostComplexUiElementAsClass_8237_shadowRootHostComplexUiElementAsClass_5a5b_frameComplexUiElementAsClass_5a5b
        = page_shadowRootHostComplexUiElementAsClass_8237_shadowRootHostComplexUiElementAsClass_5a5b + Const.hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid_5a5b);
      const page_shadowRootHostComplexUiElementAsClass_8237_shadowRootHostComplexUiElementAsClass_5a5b_frameComplexUiElementAsClass_5a5b_frameSimpleUiElementAsInterface_5a5b
        = page_shadowRootHostComplexUiElementAsClass_8237_shadowRootHostComplexUiElementAsClass_5a5b_frameComplexUiElementAsClass_5a5b + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid_5a5b);

      const shadowRootHostUiElement_child = this.createFrameInFrame({
        id_frame_parent: page_shadowRootHostComplexUiElementAsClass_8237_shadowRootHostComplexUiElementAsClass_5a5b_frameComplexUiElementAsClass_5a5b,
        id_frame_child: page_shadowRootHostComplexUiElementAsClass_8237_shadowRootHostComplexUiElementAsClass_5a5b_frameComplexUiElementAsClass_5a5b_frameSimpleUiElementAsInterface_5a5b
      });

      const shadowRootHost_in_shadowRootHost = this.createShadowRootHostInShadowRootHost({
        id_shadowRootHost_parent: page_shadowRootHostComplexUiElementAsClass_8237,
        id_shadowRootHost_child: page_shadowRootHostComplexUiElementAsClass_8237_shadowRootHostComplexUiElementAsClass_5a5b,
        elementsArray_shadowRootHost_child: [shadowRootHostUiElement_child]
      });

      cell.appendChild(shadowRootHost_in_shadowRootHost);
    }
  }

  add_Page_ShadowRootHostComplexUiElementAsClass_ShadowRootHostComplexUiElementAsClass_ShadowRootHostSimpleUiElementAsInterface(): void {
    const cell = document.getElementById("cell-page-shadowRootHostComplexUiElementAsClass-shadowRootHostComplexUiElementAsClass-shadowRootHostSimpleUiElementAsInterface");

    if (cell) {
      const comment = this.createDivWithText("Pairwise combination '2ShadowRootHosts -> ShadowRootHost' is covered in scope of other test for combination 'ShadowRootHost -> 2ShadowRootHosts'. Search by 'Page -> ShadowRootHost_Complex_UiElement_AsClass -> ShadowRootHost_Complex_UiElement_AsClass -> ShadowRootHost_Simple_UiElement_AsInterface' inside solution.");
      cell.appendChild(comment);
    }
  }

  add_Page_ShadowRootHostComplexUiElementAsClass_f929_ShadowRootHostComplexUiElementAsClass_733f_UiElementsListOfShadowRootHostSimpleUiElementsAsInterface_733f(): void {
    const cell = document.getElementById("cell-page-shadowRootHostComplexUiElementAsClass-shadowRootHostComplexUiElementAsClass-uiElementsListOfShadowRootHostSimpleUiElementsAsInterface");

    if (cell) {
      const guid_733f = '733f';
      const page_shadowRootHostComplexUiElementAsClass_f929 = Const.page_hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId('f929');
      const page_shadowRootHostComplexUiElementAsClass_f929_shadowRootHostComplexUiElementAsClass_733f = page_shadowRootHostComplexUiElementAsClass_f929 + Const.hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId('733f');

      const page_shadowRootHostComplexUiElementAsClass_f929_shadowRootHostComplexUiElementAsClass_733f_uiElementsListShadowRootHostSimpleUiElementAsInterface_733f_Indx1 =
        page_shadowRootHostComplexUiElementAsClass_f929_shadowRootHostComplexUiElementAsClass_733f + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid_733f, 1);
      const page_shadowRootHostComplexUiElementAsClass_f929_shadowRootHostComplexUiElementAsClass_733f_uiElementsListShadowRootHostSimpleUiElementAsInterface_733f_Indx2 =
        page_shadowRootHostComplexUiElementAsClass_f929_shadowRootHostComplexUiElementAsClass_733f + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid_733f, 2);

      const shadowRootHostSimpleUiElementAsInterface_733f_Indx1 = this.createShadowRootHost({ id: page_shadowRootHostComplexUiElementAsClass_f929_shadowRootHostComplexUiElementAsClass_733f_uiElementsListShadowRootHostSimpleUiElementAsInterface_733f_Indx1 });
      const shadowRootHostSimpleUiElementAsInterface_733f_Indx2 = this.createShadowRootHost({ id: page_shadowRootHostComplexUiElementAsClass_f929_shadowRootHostComplexUiElementAsClass_733f_uiElementsListShadowRootHostSimpleUiElementAsInterface_733f_Indx2 });

      const shadowRootHost_in_shadowRootHost = this.createShadowRootHostInShadowRootHost({
        id_shadowRootHost_parent: page_shadowRootHostComplexUiElementAsClass_f929,
        id_shadowRootHost_child: page_shadowRootHostComplexUiElementAsClass_f929_shadowRootHostComplexUiElementAsClass_733f,
        elementsArray_shadowRootHost_child: [shadowRootHostSimpleUiElementAsInterface_733f_Indx1, shadowRootHostSimpleUiElementAsInterface_733f_Indx2]
      });

      cell.appendChild(shadowRootHost_in_shadowRootHost);
    }
  }

  add_Page_ShadowRootHostComplexUiElementAsClass_ShadowRootHostComplexUiElementAsClass_ShadowRootHostComplexUiElementAsClass_ShadowRootHostSimpleUiElementAsInterface(): void {
    const cell = document.getElementById("cell-page-shadowRootHostComplexUiElementAsClass-shadowRootHostComplexUiElementAsClass-shadowRootHostComplexUiElementAsClass-shadowRootHostSimpleUiElementAsInterface");

    if (cell) {
      const comment = this.createDivWithText("Pairwise combination '2ShadowRootHosts -> 2ShadowRootHosts' is covered in scope of other test for combination 'ShadowRootHost -> 2ShadowRootHosts'. Search by 'Page -> ShadowRootHost_Complex_UiElement_AsClass -> ShadowRootHost_Complex_UiElement_AsClass -> ShadowRootHost_Simple_UiElement_AsInterface' inside solution.");
      cell.appendChild(comment);
    }
  }
}
