import { Component, ViewEncapsulation, AfterViewInit, Renderer2 } from '@angular/core';
import { Const } from '../Const';
import { _getShadowRoot } from '@angular/cdk/platform';
import { PgTaQaTestPageSearchBaseComponent } from '../pg-ta-qa-test-page-search-base/pg-ta-qa-test-page-search-base';

@Component({
  selector: 'app-pg-ta-qa-test-page-search-relative-to-2fr-complex-uielements',
  templateUrl: './pg-ta-qa-test-page-search-relative-to-2fr-complex-uielements.component.html',
  styleUrls: ['./pg-ta-qa-test-page-search-relative-to-2fr-complex-uielements.component.css'],
})

export class PgTaQaTestPageSearchRelativeTo2FramesComplexUiElementsComponent extends PgTaQaTestPageSearchBaseComponent implements AfterViewInit {
  constructor(protected renderer: Renderer2) {
    super(renderer); // Call the base class constructor
  }

  Page_Frame_Complex_UiElement_As_Class_Frame_Complex_UiElement_As_Class_Simple_UiElement_As_Interface_Header: string
    = Const.Page_hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Simple_UiElement_As_Interface;

  Page_Frame_Complex_UiElement_As_Class_Frame_Complex_UiElement_As_Class_Complex_UiElement_As_Class_Header: string
    = Const.Page_hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Complex_UiElement_As_Class;

  Page_Frame_Complex_UiElement_As_Class_Frame_Complex_UiElement_As_Class_UiElementsList_Of_Simple_UiElements_As_Interface_Header: string
    = Const.Page_hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_Simple_UiElements_As_Interface;

  Page_Frame_Complex_UiElement_As_Class_Frame_Complex_UiElement_As_Class_UiElementsList_Of_Complex_UiElements_As_Class_Header: string
    = Const.Page_hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_Complex_UiElements_As_Class;

  Page_Frame_Complex_UiElement_As_Class_Frame_Complex_UiElement_As_Class_Frame_Simple_UiElement_As_Interface_Header: string
    = Const.Page_hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Simple_UiElement_As_Interface;

  Page_Frame_Complex_UiElement_As_Class_Frame_Complex_UiElement_As_Class_UiElementsList_Of_Frame_Simple_UiElements_As_Interface_Header: string
    = Const.Page_hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_Frame_Simple_UiElements_As_Interface;

  Page_Frame_Complex_UiElement_As_Class_Frame_Complex_UiElement_As_Class_Frame_Complex_UiElement_As_Class_Frame_Simple_UiElement_As_Interface_Header: string
    = Const.Page_hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Simple_UiElement_As_Interface;

  Page_Frame_Complex_UiElement_As_Class_Frame_Complex_UiElement_As_Class_ShadowRootHost_Simple_UiElement_As_Interface_Header: string
    = Const.Page_hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Simple_UiElement_As_Interface;

  Page_Frame_Complex_UiElement_As_Class_Frame_Complex_UiElement_As_Class_UiElementsList_Of_ShadowRootHost_Simple_UiElements_As_Interface_Header: string
    = Const.Page_hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_ShadowRootHost_Simple_UiElements_As_Interface;

  Page_Frame_Complex_UiElement_As_Class_Frame_Complex_UiElement_As_Class_ShadowRootHost_Complex_UiElement_As_Class_ShadowRootHost_Simple_UiElement_As_Interface_Header: string
    = Const.Page_hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Simple_UiElement_As_Interface;


  ngAfterViewInit(): void {
    this.add_Page_FrameComplexUiElementAsClass_e720_FrameComplexUiElementAsClass_b7bf_SimpleUiElementAsInterface_b7bf();
    this.add_Page_FrameComplexUiElementAsClass_ae97_FrameComplexUiElementAsClass_85b8_ComplexUiElementAsClass_85b8();
    this.add_Page_FrameComplexUiElementAsClass_d299_FrameComplexUiElementAsClass_b6ad_UiElementsListOfSimpleUiElementsAsInterface_56d9();
    this.add_Page_FrameComplexUiElementAsClass_4f4d_FrameComplexUiElementAsClass_9984_UiElementsListOfComplexUiElementsAsClass_83f1();
    this.add_Page_FrameComplexUiElementAsClass_FrameComplexUiElementAsClass_FrameSimpleUiElementAsInterface();
    this.add_Page_FrameComplexUiElementAsClass_78c2_FrameComplexUiElementAsClass_4160_UiElementsListOfFrameSimpleUiElementsAsInterface_4160();
    this.add_Page_FrameComplexUiElementAsClass_FrameComplexUiElementAsClass_FrameComplexUiElementAsClass_FrameSimpleUiElementAsInterface();
    this.add_Page_FrameComplexUiElementAsClass_e8a7_FrameComplexUiElementAsClass_2075_ShadowRootHostSimpleUiElementAsInterface_2075();
    this.add_Page_FrameComplexUiElementAsClass_3279_Page_FrameComplexUiElementAsClass_4ee2_UiElementsListOfShadowRootHostSimpleUiElementsAsInterface_4ee2();
    this.add_Page_FrameComplexUiElementAsClass_29f4_Page_FrameComplexUiElementAsClass_f2ab_ShadowRootHostComplexUiElementAsClass_f2ab_ShadowRootHostSimpleUiElementAsInterface_f2ab();
  }

  add_Page_FrameComplexUiElementAsClass_e720_FrameComplexUiElementAsClass_b7bf_SimpleUiElementAsInterface_b7bf(): void {
    const cell = document.getElementById("cell-page-frameComplexUiElementAsClass-frameComplexUiElementAsClass-simpleUiElementAsInterface");

    if (cell) {
      const guid_b7bf = 'b7bf';
      const page_frameComplexUiElementAsClass_e720 = Const.page_hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId('e720');
      const page_frameComplexUiElementAsClass_e720_frameComplexUiElementAsClass_b7bf = page_frameComplexUiElementAsClass_e720 + Const.hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid_b7bf);
      const page_frameComplexUiElementAsClass_e720_frameComplexUiElementAsClass_b7bf_simpleUiElementAsInterface_b7bf = page_frameComplexUiElementAsClass_e720_frameComplexUiElementAsClass_b7bf + Const.hyphenRightArrow + this.getSimpleUiElementAsInterfaceWithId(guid_b7bf);

      const simpleUiElement_child = this.createButtonWithId(page_frameComplexUiElementAsClass_e720_frameComplexUiElementAsClass_b7bf_simpleUiElementAsInterface_b7bf);
      const frame_in_frame = this.createFrameInFrame({
        id_frame_parent: page_frameComplexUiElementAsClass_e720,
        id_frame_child: page_frameComplexUiElementAsClass_e720_frameComplexUiElementAsClass_b7bf,
        elementsArray_frame_child: [simpleUiElement_child]
      });

      cell.appendChild(frame_in_frame);
    }
  }

  add_Page_FrameComplexUiElementAsClass_ae97_FrameComplexUiElementAsClass_85b8_ComplexUiElementAsClass_85b8(): void {
    const cell = document.getElementById("cell-page-frameComplexUiElementAsClass-frameComplexUiElementAsClass-complexUiElementAsClass");

    if (cell) {
      const guid_85b8 = '85b8';
      const page_frameComplexUiElementAsClass_ae97 = Const.page_hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId('ae97');
      const page_frameComplexUiElementAsClass_ae97_frameComplexUiElementAsClass_85b8 = page_frameComplexUiElementAsClass_ae97 + Const.hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid_85b8);
      const page_frameComplexUiElementAsClass_ae97_frameComplexUiElementAsClass_85b8_simpleUiElementAsInterface_85b8 = page_frameComplexUiElementAsClass_ae97_frameComplexUiElementAsClass_85b8 + Const.hyphenRightArrow + this.getComplexUiElementAsClassWithId(guid_85b8);

      const simpleUiElement_child = this.createDivWithText(page_frameComplexUiElementAsClass_ae97_frameComplexUiElementAsClass_85b8_simpleUiElementAsInterface_85b8);
      const frame_in_frame = this.createFrameInFrame({
        id_frame_parent: page_frameComplexUiElementAsClass_ae97,
        id_frame_child: page_frameComplexUiElementAsClass_ae97_frameComplexUiElementAsClass_85b8,
        elementsArray_frame_child: [simpleUiElement_child]
      });

      cell.appendChild(frame_in_frame);
    }
  }

  add_Page_FrameComplexUiElementAsClass_d299_FrameComplexUiElementAsClass_b6ad_UiElementsListOfSimpleUiElementsAsInterface_56d9(): void {
    const cell = document.getElementById("cell-page-frameComplexUiElementAsClass-frameComplexUiElementAsClass-uiElementsListOfSimpleUiElementsAsInterface");

    if (cell) {
      const guid_56d9 = '56d9';
      const page_frameComplexUiElementAsClass_d299 = Const.page_hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId('d299');
      const page_frameComplexUiElementAsClass_d299_frameComplexUiElementAsClass_b6ad = page_frameComplexUiElementAsClass_d299 + Const.hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId('b6ad');

      const page_frameComplexUiElementAsClass_d299_frameComplexUiElementAsClass_b6ad_uiElementsListSimpleUiElementAsInterface_56d9_Indx1 =
        page_frameComplexUiElementAsClass_d299_frameComplexUiElementAsClass_b6ad + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithId(guid_56d9, 1);
      const page_frameComplexUiElementAsClass_d299_frameComplexUiElementAsClass_b6ad_uiElementsListSimpleUiElementAsInterface_56d9_Indx2 =
        page_frameComplexUiElementAsClass_d299_frameComplexUiElementAsClass_b6ad + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithId(guid_56d9, 2);

      const simpleUiElementAsInterface_56d9_Indx1 = this.createButtonWithId(page_frameComplexUiElementAsClass_d299_frameComplexUiElementAsClass_b6ad_uiElementsListSimpleUiElementAsInterface_56d9_Indx1);
      const simpleUiElementAsInterface_56d9_Indx2 = this.createButtonWithId(page_frameComplexUiElementAsClass_d299_frameComplexUiElementAsClass_b6ad_uiElementsListSimpleUiElementAsInterface_56d9_Indx2);

      const frame_in_frame = this.createFrameInFrame({
        id_frame_parent: page_frameComplexUiElementAsClass_d299,
        id_frame_child: page_frameComplexUiElementAsClass_d299_frameComplexUiElementAsClass_b6ad,
        elementsArray_frame_child: [simpleUiElementAsInterface_56d9_Indx1, simpleUiElementAsInterface_56d9_Indx2]
      });

      cell.appendChild(frame_in_frame);
    }
  }

  add_Page_FrameComplexUiElementAsClass_4f4d_FrameComplexUiElementAsClass_9984_UiElementsListOfComplexUiElementsAsClass_83f1(): void {
    const cell = document.getElementById("cell-page-frameComplexUiElementAsClass-frameComplexUiElementAsClass-uiElementsListOfComplexUiElementsAsClass");

    if (cell) {

      const guid_83f1 = '83f1';
      const page_frameComplexUiElementAsClass_4f4d = Const.page_hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId('4f4d');
      const page_frameComplexUiElementAsClass_4f4d_frameComplexUiElementAsClass_9984 = page_frameComplexUiElementAsClass_4f4d + Const.hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId('9984');

      const page_frameComplexUiElementAsClass_4f4d_frameComplexUiElementAsClass_9984_uiElementsListComplexUiElementAsClass_83f1_Indx1 =
        page_frameComplexUiElementAsClass_4f4d_frameComplexUiElementAsClass_9984 + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_83f1, 1);
      const page_frameComplexUiElementAsClass_4f4d_frameComplexUiElementAsClass_9984_uiElementsListComplexUiElementAsClass_83f1_Indx2 =
        page_frameComplexUiElementAsClass_4f4d_frameComplexUiElementAsClass_9984 + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_83f1, 2);

      const complexUiElementAsClass_83f1_Indx1 = this.createButtonWithId(page_frameComplexUiElementAsClass_4f4d_frameComplexUiElementAsClass_9984_uiElementsListComplexUiElementAsClass_83f1_Indx1);
      const complexUiElementAsClass_83f1_Indx2 = this.createButtonWithId(page_frameComplexUiElementAsClass_4f4d_frameComplexUiElementAsClass_9984_uiElementsListComplexUiElementAsClass_83f1_Indx2);

      const frame_in_frame = this.createFrameInFrame({
        id_frame_parent: page_frameComplexUiElementAsClass_4f4d,
        id_frame_child: page_frameComplexUiElementAsClass_4f4d_frameComplexUiElementAsClass_9984,
        elementsArray_frame_child: [complexUiElementAsClass_83f1_Indx1, complexUiElementAsClass_83f1_Indx2]
      });

      cell.appendChild(frame_in_frame);
    }
  }

  add_Page_FrameComplexUiElementAsClass_FrameComplexUiElementAsClass_FrameSimpleUiElementAsInterface(): void {
    const cell = document.getElementById("cell-page-frameComplexUiElementAsClass-frameComplexUiElementAsClass-frameSimpleUiElementAsInterface");

    if (cell) {
      const comment = this.createDivWithText("Pairwise combination '2Frames -> Frame' is covered in scope of other test for combination 'Frame -> 2Frames'. Search by 'Page -> Frame_Complex_UiElement_AsClass -> Frame_Complex_UiElement_AsClass -> Frame_Simple_UiElement_AsInterface' inside solution.");
      cell.appendChild(comment);
    }
  }

  add_Page_FrameComplexUiElementAsClass_78c2_FrameComplexUiElementAsClass_4160_UiElementsListOfFrameSimpleUiElementsAsInterface_4160(): void {
    const cell = document.getElementById("cell-page-frameComplexUiElementAsClass-frameComplexUiElementAsClass-uiElementsListOfFrameSimpleUiElementsAsInterface");

    if (cell) {
      const guid_4160 = '4160';
      const page_frameComplexUiElementAsClass_78c2 = Const.page_hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId('78c2');
      const page_frameComplexUiElementAsClass_78c2_frameComplexUiElementAsClass_4160 = page_frameComplexUiElementAsClass_78c2 + Const.hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId('4160');

      const page_frameComplexUiElementAsClass_78c2_frameComplexUiElementAsClass_4160_uiElementsListFrameSimpleUiElementAsInterface_4160_Indx1 =
        page_frameComplexUiElementAsClass_78c2_frameComplexUiElementAsClass_4160 + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid_4160, 1);
      const page_frameComplexUiElementAsClass_78c2_frameComplexUiElementAsClass_4160_uiElementsListFrameSimpleUiElementAsInterface_4160_Indx2 =
        page_frameComplexUiElementAsClass_78c2_frameComplexUiElementAsClass_4160 + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid_4160, 2);

      const frameSimpleUiElementAsInterface_4160_Indx1 = this.createFrame({ id: page_frameComplexUiElementAsClass_78c2_frameComplexUiElementAsClass_4160_uiElementsListFrameSimpleUiElementAsInterface_4160_Indx1 });
      const frameSimpleUiElementAsInterface_4160_Indx2 = this.createFrame({ id: page_frameComplexUiElementAsClass_78c2_frameComplexUiElementAsClass_4160_uiElementsListFrameSimpleUiElementAsInterface_4160_Indx2 });

      const frame_in_frame = this.createFrameInFrame({
        id_frame_parent: page_frameComplexUiElementAsClass_78c2,
        id_frame_child: page_frameComplexUiElementAsClass_78c2_frameComplexUiElementAsClass_4160,
        elementsArray_frame_child: [frameSimpleUiElementAsInterface_4160_Indx1, frameSimpleUiElementAsInterface_4160_Indx2]
      });

      cell.appendChild(frame_in_frame);
    }
  }

  add_Page_FrameComplexUiElementAsClass_FrameComplexUiElementAsClass_FrameComplexUiElementAsClass_FrameSimpleUiElementAsInterface(): void {
    const cell = document.getElementById("cell-page-frameComplexUiElementAsClass-frameComplexUiElementAsClass-frameComplexUiElementAsClass-frameSimpleUiElementAsInterface");

    if (cell) {
      const comment = this.createDivWithText("Pairwise combination '2Frames -> 2Frames' is covered in scope of other test for combination 'Frame -> 2Frames'. Search by 'Page -> Frame_Complex_UiElement_AsClass -> Frame_Complex_UiElement_AsClass -> Frame_Simple_UiElement_AsInterface' inside solution.");
      cell.appendChild(comment);
    }
  }

  add_Page_FrameComplexUiElementAsClass_e8a7_FrameComplexUiElementAsClass_2075_ShadowRootHostSimpleUiElementAsInterface_2075(): void {
    const cell = document.getElementById("cell-page-frameComplexUiElementAsClass-frameComplexUiElementAsClass-shadowRootHostSimpleUiElementAsInterface");

    if (cell) {
      const guid_2075 = '2075';
      const page_frameComplexUiElementAsClass_e8a7 = Const.page_hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId('e8a7');
      const page_frameComplexUiElementAsClass_e8a7_frameComplexUiElementAsClass_2075 = page_frameComplexUiElementAsClass_e8a7 + Const.hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid_2075);
      const page_frameComplexUiElementAsClass_e8a7_frameComplexUiElementAsClass_2075_shadowRootHostSimpleUiElementAsInterface_2075 = page_frameComplexUiElementAsClass_e8a7_frameComplexUiElementAsClass_2075 + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid_2075);

      const shadowRootHostUiElement_child = this.createShadowRootHost({ id: page_frameComplexUiElementAsClass_e8a7_frameComplexUiElementAsClass_2075_shadowRootHostSimpleUiElementAsInterface_2075 });
      const frame_in_frame = this.createFrameInFrame({
        id_frame_parent: page_frameComplexUiElementAsClass_e8a7,
        id_frame_child: page_frameComplexUiElementAsClass_e8a7_frameComplexUiElementAsClass_2075,
        elementsArray_frame_child: [shadowRootHostUiElement_child]
      });

      cell.appendChild(frame_in_frame);
    }
  }

  add_Page_FrameComplexUiElementAsClass_3279_Page_FrameComplexUiElementAsClass_4ee2_UiElementsListOfShadowRootHostSimpleUiElementsAsInterface_4ee2(): void {
    const cell = document.getElementById("cell-page-frameComplexUiElementAsClass-frameComplexUiElementAsClass-uiElementsListOfShadowRootHostSimpleUiElementsAsInterface");

    if (cell) {
      const guid_4ee2 = '4ee2';
      const page_frameComplexUiElementAsClass_3279 = Const.page_hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId('3279');
      const page_frameComplexUiElementAsClass_3279_frameComplexUiElementAsClass_4ee2 = page_frameComplexUiElementAsClass_3279 + Const.hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId('4ee2');

      const page_frameComplexUiElementAsClass_3279_frameComplexUiElementAsClass_4ee2_uiElementsListShadowRootHostSimpleUiElementAsInterface_4ee2_Indx1 =
        page_frameComplexUiElementAsClass_3279_frameComplexUiElementAsClass_4ee2 + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid_4ee2, 1);
      const page_frameComplexUiElementAsClass_3279_frameComplexUiElementAsClass_4ee2_uiElementsListShadowRootHostSimpleUiElementAsInterface_4ee2_Indx2 =
        page_frameComplexUiElementAsClass_3279_frameComplexUiElementAsClass_4ee2 + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid_4ee2, 2);

      const shadowRootHostSimpleUiElementAsInterface_4ee2_Indx1 = this.createShadowRootHost({ id: page_frameComplexUiElementAsClass_3279_frameComplexUiElementAsClass_4ee2_uiElementsListShadowRootHostSimpleUiElementAsInterface_4ee2_Indx1 });
      const shadowRootHostSimpleUiElementAsInterface_4ee2_Indx2 = this.createShadowRootHost({ id: page_frameComplexUiElementAsClass_3279_frameComplexUiElementAsClass_4ee2_uiElementsListShadowRootHostSimpleUiElementAsInterface_4ee2_Indx2 });

      const frame_in_frame = this.createFrameInFrame({
        id_frame_parent: page_frameComplexUiElementAsClass_3279,
        id_frame_child: page_frameComplexUiElementAsClass_3279_frameComplexUiElementAsClass_4ee2,
        elementsArray_frame_child: [shadowRootHostSimpleUiElementAsInterface_4ee2_Indx1, shadowRootHostSimpleUiElementAsInterface_4ee2_Indx2]
      });

      cell.appendChild(frame_in_frame);
    }
  }

  add_Page_FrameComplexUiElementAsClass_29f4_Page_FrameComplexUiElementAsClass_f2ab_ShadowRootHostComplexUiElementAsClass_f2ab_ShadowRootHostSimpleUiElementAsInterface_f2ab(): void {
    const cell = document.getElementById("cell-page-frameComplexUiElementAsClass-frameComplexUiElementAsClass-shadowRootHostComplexUiElementAsClass-shadowRootHostSimpleUiElementAsInterface");

    if (cell) {
      const guid_f2ab = 'f2ab';
      const page_frameComplexUiElementAsClass_29f4 = Const.page_hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId('29f4');
      const page_frameComplexUiElementAsClass_29f4_frameComplexUiElementAsClass_f2ab = page_frameComplexUiElementAsClass_29f4 + Const.hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid_f2ab);

      const page_frameComplexUiElementAsClass_29f4_frameComplexUiElementAsClass_f2ab_shadowRootHostComplexUiElementAsClass_f2ab
        = page_frameComplexUiElementAsClass_29f4_frameComplexUiElementAsClass_f2ab + Const.hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid_f2ab);
      const page_frameComplexUiElementAsClass_29f4_frameComplexUiElementAsClass_f2ab_shadowRootHostComplexUiElementAsClass_f2ab_shadowRootHostSimpleUiElementAsInterface_f2ab
        = page_frameComplexUiElementAsClass_29f4_frameComplexUiElementAsClass_f2ab_shadowRootHostComplexUiElementAsClass_f2ab + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid_f2ab);

      const shadowRootHostUiElement_child = this.createShadowRootHostInShadowRootHost({
        id_shadowRootHost_parent: page_frameComplexUiElementAsClass_29f4_frameComplexUiElementAsClass_f2ab_shadowRootHostComplexUiElementAsClass_f2ab,
        id_shadowRootHost_child: page_frameComplexUiElementAsClass_29f4_frameComplexUiElementAsClass_f2ab_shadowRootHostComplexUiElementAsClass_f2ab_shadowRootHostSimpleUiElementAsInterface_f2ab
      });

      const frame_in_frame = this.createFrameInFrame({
        id_frame_parent: page_frameComplexUiElementAsClass_29f4,
        id_frame_child: page_frameComplexUiElementAsClass_29f4_frameComplexUiElementAsClass_f2ab,
        elementsArray_frame_child: [shadowRootHostUiElement_child]
      });

      cell.appendChild(frame_in_frame);
    }
  }
}
