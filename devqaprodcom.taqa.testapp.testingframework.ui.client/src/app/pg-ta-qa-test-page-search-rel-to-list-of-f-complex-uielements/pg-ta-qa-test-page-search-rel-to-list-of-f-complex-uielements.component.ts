import { Component, ViewEncapsulation, AfterViewInit, Renderer2 } from '@angular/core';
import { Const } from '../Const';
import { _getShadowRoot } from '@angular/cdk/platform';
import { PgTaQaTestPageSearchBaseComponent } from '../pg-ta-qa-test-page-search-base/pg-ta-qa-test-page-search-base';

@Component({
  selector: 'app-pg-ta-qa-test-page-search-rel-to-list-of-f-complex-uielements',
  templateUrl: './pg-ta-qa-test-page-search-rel-to-list-of-f-complex-uielements.component.html',
  styleUrls: ['./pg-ta-qa-test-page-search-rel-to-list-of-f-complex-uielements.component.css'],
})

export class PgTaQaTestPageSearchRelativeToListOfFrameComplexUiElementsComponent extends PgTaQaTestPageSearchBaseComponent implements AfterViewInit {
  constructor(protected renderer: Renderer2) {
    super(renderer); // Call the base class constructor
  }

  Page_UiElementsList_Of_Frame_Complex_UiElements_As_Class_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_Frame_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.Simple_UiElement_As_Interface;
  Page_UiElementsList_Of_Frame_Complex_UiElements_As_Class_Complex_UiElement_As_Class_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_Frame_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.Complex_UiElement_As_Class;
  Page_UiElementsList_Of_Frame_Complex_UiElements_As_Class_UiElementsList_Of_Simple_UiElements_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_Frame_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_Simple_UiElements_As_Interface;
  Page_UiElementsList_Of_Frame_Complex_UiElements_As_Class_UiElementsList_Of_Complex_UiElements_As_Class_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_Frame_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_Complex_UiElements_As_Class;
  Page_UiElementsList_Of_Frame_Complex_UiElements_As_Class_Frame_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_Frame_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.Frame_Simple_UiElement_As_Interface;
  Page_UiElementsList_Of_Frame_Complex_UiElements_As_Class_UiElementsList_Of_Frame_Simple_UiElements_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_Frame_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_Frame_Simple_UiElements_As_Interface;
  Page_UiElementsList_Of_Frame_Complex_UiElements_As_Class_Frame_Complex_UiElement_As_Class_Frame_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_Frame_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Simple_UiElement_As_Interface;
  Page_UiElementsList_Of_Frame_Complex_UiElements_As_Class_ShadowRootHost_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_Frame_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Simple_UiElement_As_Interface;
  Page_UiElementsList_Of_Frame_Complex_UiElements_As_Class_UiElementsList_Of_ShadowRootHost_Simple_UiElements_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_Frame_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_ShadowRootHost_Simple_UiElements_As_Interface;
  Page_UiElementsList_Of_Frame_Complex_UiElements_As_Class_ShadowRootHost_Complex_UiElement_As_Class_ShadowRootHost_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_Frame_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Simple_UiElement_As_Interface;


  ngAfterViewInit(): void {
    this.add_Page_UiElementsListOfFrameComplexUiElementsAsClass_5d7b_SimpleUiElementAsInterface_5d7b();
    this.add_Page_UiElementsListOfFrameComplexUiElementsAsClass_5694_ComplexUiElementAsClass_246f();
    this.add_Page_UiElementsListOfFrameComplexUiElementsAsClass_473a_UiElementsListOfSimpleUiElementsAsInterface_b48f();
    this.add_Page_UiElementsListOfFrameComplexUiElementsAsClass_5c57_UiElementsListOfComplexUiElementsAsClass_0f36();
    this.add_Page_UiElementsListOfFrameComplexUiElementsAsClass_5d5a_FrameSimpleUiElementAsInterface_5d5a();
    this.add_Page_UiElementsListOfFrameComplexUiElementsAsClass_dd66_UiElementsListOfFrameSimpleUiElementsAsInterface_ac68();
    this.add_Page_UiElementsListOfFrameComplexUiElementsAsClass_558a_FrameComplexUiElementAsClass_a401_FrameSimpleUiElementAsInterface_a401();
    this.add_Page_UiElementsListOfFrameComplexUiElementsAsClass_4ffa_ShadowRootHostSimpleUiElementAsInterface_4ffa();
    this.add_Page_UiElementsListOfFrameComplexUiElementsAsClass_93c7_UiElementsListOfShadowRootHostSimpleUiElementsAsInterface_7580();
    this.add_Page_UiElementsListOfFrameComplexUiElementsAsClass_76f1_ShadowRootHostComplexUiElementAsClass_76f1_ShadowRootHostSimpleUiElementAsInterface_76f1();
  }

  add_Page_UiElementsListOfFrameComplexUiElementsAsClass_5d7b_SimpleUiElementAsInterface_5d7b(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfFrameComplexUiElementsAsClass-simpleUiElementAsInterface");

    if (cell) {
      const guid = "5d7b";
      const page_uiElementsList_frameComplexUiElementAsClass_5d7b_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid, 1);
      const page_uiElementsList_frameComplexUiElementAsClass_5d7b_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid, 2);

      const page_uiElementsList_frameComplexUiElementAsClass_5d7b_simpleUiElementAsInterface_5d7b_Name = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithoutIndex(guid) + Const.hyphenRightArrow + this.getSimpleUiElementAsInterfaceWithId(guid);

      const page_uiElementsList_frameComplexUiElementAsClass_5d7b_Indx1_simpleUiElementAsInterface_5d7b_Text = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid, 1) + Const.hyphenRightArrow + this.getSimpleUiElementAsInterfaceWithId(guid);
      const page_uiElementsList_frameComplexUiElementAsClass_5d7b_Indx2_simpleUiElementAsInterface_5d7b_Text = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid, 2) + Const.hyphenRightArrow + this.getSimpleUiElementAsInterfaceWithId(guid);

      const uiElementsList_frameComplexUiElementAsClass_5d7b_Indx1_simpleUiElement_5d7b = this.createButtonWithName(page_uiElementsList_frameComplexUiElementAsClass_5d7b_simpleUiElementAsInterface_5d7b_Name, page_uiElementsList_frameComplexUiElementAsClass_5d7b_Indx1_simpleUiElementAsInterface_5d7b_Text);
      const uiElementsList_frameComplexUiElementAsClass_5d7b_Indx2_simpleUiElement_5d7b = this.createButtonWithName(page_uiElementsList_frameComplexUiElementAsClass_5d7b_simpleUiElementAsInterface_5d7b_Name, page_uiElementsList_frameComplexUiElementAsClass_5d7b_Indx2_simpleUiElementAsInterface_5d7b_Text);

      const uiElementsList_frameComplexUiElementAsClass_5d7b_Indx1 = this.createFrame({ id: page_uiElementsList_frameComplexUiElementAsClass_5d7b_Indx1_Id, elementsArray: [uiElementsList_frameComplexUiElementAsClass_5d7b_Indx1_simpleUiElement_5d7b] });
      const uiElementsList_frameComplexUiElementAsClass_5d7b_Indx2 = this.createFrame({ id: page_uiElementsList_frameComplexUiElementAsClass_5d7b_Indx2_Id, elementsArray: [uiElementsList_frameComplexUiElementAsClass_5d7b_Indx2_simpleUiElement_5d7b] });

      cell.appendChild(uiElementsList_frameComplexUiElementAsClass_5d7b_Indx1);
      cell.appendChild(uiElementsList_frameComplexUiElementAsClass_5d7b_Indx2);
    }
  }


  add_Page_UiElementsListOfFrameComplexUiElementsAsClass_5694_ComplexUiElementAsClass_246f(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfFrameComplexUiElementsAsClass-complexUiElementAsClass");

    if (cell) {
      const guid_5694 = "5694";
      const guid_246f = "246f";
      const page_uiElementsList_frameComplexUiElementAsClass_5694_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_5694, 1);
      const page_uiElementsList_frameComplexUiElementAsClass_5694_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_5694, 2);

      const page_uiElementsList_frameComplexUiElementAsClass_5694_complexUiElementAsClass_246f_DataTestId = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithoutIndex(guid_5694) + Const.hyphenRightArrow + this.getComplexUiElementAsClassWithId(guid_246f);

      const page_uiElementsList_frameComplexUiElementAsClass_5694_Indx1_complexUiElementAsClass_246f_Text = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_5694, 1) + Const.hyphenRightArrow + this.getComplexUiElementAsClassWithId(guid_246f);
      const page_uiElementsList_frameComplexUiElementAsClass_5694_Indx2_complexUiElementAsClass_246f_Text = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_5694, 2) + Const.hyphenRightArrow + this.getComplexUiElementAsClassWithId(guid_246f);

      const uiElementsList_frameComplexUiElementAsClass_5694_Indx1_complexUiElement_5694 = this.createDivWithDataTestIdWithText(page_uiElementsList_frameComplexUiElementAsClass_5694_complexUiElementAsClass_246f_DataTestId, page_uiElementsList_frameComplexUiElementAsClass_5694_Indx1_complexUiElementAsClass_246f_Text);
      const uiElementsList_frameComplexUiElementAsClass_5694_Indx2_complexUiElement_5694 = this.createDivWithDataTestIdWithText(page_uiElementsList_frameComplexUiElementAsClass_5694_complexUiElementAsClass_246f_DataTestId, page_uiElementsList_frameComplexUiElementAsClass_5694_Indx2_complexUiElementAsClass_246f_Text);


      const uiElementsList_frameComplexUiElementAsClass_5694_Indx1 =
        this.createFrame({ id: page_uiElementsList_frameComplexUiElementAsClass_5694_Indx1_Id, elementsArray: [uiElementsList_frameComplexUiElementAsClass_5694_Indx1_complexUiElement_5694] });
      const uiElementsList_frameComplexUiElementAsClass_5694_Indx2 =
        this.createFrame({ id: page_uiElementsList_frameComplexUiElementAsClass_5694_Indx2_Id, elementsArray: [uiElementsList_frameComplexUiElementAsClass_5694_Indx2_complexUiElement_5694] });

      cell.appendChild(uiElementsList_frameComplexUiElementAsClass_5694_Indx1);
      cell.appendChild(uiElementsList_frameComplexUiElementAsClass_5694_Indx2);
    }
  }

  add_Page_UiElementsListOfFrameComplexUiElementsAsClass_473a_UiElementsListOfSimpleUiElementsAsInterface_b48f(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfFrameComplexUiElementsAsClass-uiElementsListOfSimpleUiElementsAsInterface");

    if (cell) {
      const guid_473a = "473a";
      const guid_b48f = "b48f";
      const page_uiElementsList_frameComplexUiElementAsClass_473a_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_473a, 1);
      const page_uiElementsList_frameComplexUiElementAsClass_473a_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_473a, 2);

      const page_uiElementsList_frameComplexUiElementAsClass_473a_simpleUiElementAsInterface_b48f_Name = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithoutIndex(guid_473a) + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithIdWithoutIndex(guid_b48f);

      const page_uiElementsList_frameComplexUiElementAsClass_473a_Indx1_simpleUiElementAsInterface_b48f_Indx1_Text = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_473a, 1) + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithId(guid_b48f, 1);
      const page_uiElementsList_frameComplexUiElementAsClass_473a_Indx1_simpleUiElementAsInterface_b48f_Indx2_Text = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_473a, 1) + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithId(guid_b48f, 2);
      const page_uiElementsList_frameComplexUiElementAsClass_473a_Indx2_simpleUiElementAsInterface_b48f_Indx1_Text = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_473a, 2) + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithId(guid_b48f, 1);
      const page_uiElementsList_frameComplexUiElementAsClass_473a_Indx2_simpleUiElementAsInterface_b48f_Indx2_Text = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_473a, 2) + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithId(guid_b48f, 2);

      const uiElementsList_frameComplexUiElementAsClass_473a_Indx1_simpleUiElementAsInterface_b48f_Indx1 = this.createButtonWithName(page_uiElementsList_frameComplexUiElementAsClass_473a_simpleUiElementAsInterface_b48f_Name, page_uiElementsList_frameComplexUiElementAsClass_473a_Indx1_simpleUiElementAsInterface_b48f_Indx1_Text);
      const uiElementsList_frameComplexUiElementAsClass_473a_Indx1_simpleUiElementAsInterface_b48f_Indx2 = this.createButtonWithName(page_uiElementsList_frameComplexUiElementAsClass_473a_simpleUiElementAsInterface_b48f_Name, page_uiElementsList_frameComplexUiElementAsClass_473a_Indx1_simpleUiElementAsInterface_b48f_Indx2_Text);
      const uiElementsList_frameComplexUiElementAsClass_473a_Indx2_simpleUiElementAsInterface_b48f_Indx1 = this.createButtonWithName(page_uiElementsList_frameComplexUiElementAsClass_473a_simpleUiElementAsInterface_b48f_Name, page_uiElementsList_frameComplexUiElementAsClass_473a_Indx2_simpleUiElementAsInterface_b48f_Indx1_Text);
      const uiElementsList_frameComplexUiElementAsClass_473a_Indx2_simpleUiElementAsInterface_b48f_Indx2 = this.createButtonWithName(page_uiElementsList_frameComplexUiElementAsClass_473a_simpleUiElementAsInterface_b48f_Name, page_uiElementsList_frameComplexUiElementAsClass_473a_Indx2_simpleUiElementAsInterface_b48f_Indx2_Text);

      const uiElementsList_frameComplexUiElementAsClass_473a_Indx1 =
        this.createFrame({ id: page_uiElementsList_frameComplexUiElementAsClass_473a_Indx1_Id, elementsArray: [uiElementsList_frameComplexUiElementAsClass_473a_Indx1_simpleUiElementAsInterface_b48f_Indx1, uiElementsList_frameComplexUiElementAsClass_473a_Indx1_simpleUiElementAsInterface_b48f_Indx2] });
      const uiElementsList_frameComplexUiElementAsClass_473a_Indx2 =
        this.createFrame({ id: page_uiElementsList_frameComplexUiElementAsClass_473a_Indx2_Id, elementsArray: [uiElementsList_frameComplexUiElementAsClass_473a_Indx2_simpleUiElementAsInterface_b48f_Indx1, uiElementsList_frameComplexUiElementAsClass_473a_Indx2_simpleUiElementAsInterface_b48f_Indx2] });

      cell.appendChild(uiElementsList_frameComplexUiElementAsClass_473a_Indx1);
      cell.appendChild(uiElementsList_frameComplexUiElementAsClass_473a_Indx2);
    }
  }

  add_Page_UiElementsListOfFrameComplexUiElementsAsClass_5c57_UiElementsListOfComplexUiElementsAsClass_0f36(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfFrameComplexUiElementsAsClass-uiElementsListOfComplexUiElementsAsClass");

    if (cell) {
      const guid_5c57 = "5c57";
      const guid_0f36 = "0f36";
      const page_uiElementsList_frameComplexUiElementAsClass_5c57_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_5c57, 1);
      const page_uiElementsList_frameComplexUiElementAsClass_5c57_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_5c57, 2);

      const page_uiElementsList_frameComplexUiElementAsClass_5c57_complexUiElementAsClass_0f36_DataTestId = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithoutIndex(guid_5c57) + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithoutIndex(guid_0f36);

      const page_uiElementsList_frameComplexUiElementAsClass_5c57_Indx1_complexUiElementAsClass_0f36_Indx1_Text = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_5c57, 1) + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_0f36, 1);
      const page_uiElementsList_frameComplexUiElementAsClass_5c57_Indx1_complexUiElementAsClass_0f36_Indx2_Text = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_5c57, 1) + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_0f36, 2);
      const page_uiElementsList_frameComplexUiElementAsClass_5c57_Indx2_complexUiElementAsClass_0f36_Indx1_Text = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_5c57, 2) + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_0f36, 1);
      const page_uiElementsList_frameComplexUiElementAsClass_5c57_Indx2_complexUiElementAsClass_0f36_Indx2_Text = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_5c57, 2) + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_0f36, 2);


      const uiElementsList_frameComplexUiElementAsClass_5c57_Indx1_complexUiElementAsClass_0f36_Indx1 = this.createDivWithDataTestIdWithText(page_uiElementsList_frameComplexUiElementAsClass_5c57_complexUiElementAsClass_0f36_DataTestId, page_uiElementsList_frameComplexUiElementAsClass_5c57_Indx1_complexUiElementAsClass_0f36_Indx1_Text);
      const uiElementsList_frameComplexUiElementAsClass_5c57_Indx1_complexUiElementAsClass_0f36_Indx2 = this.createDivWithDataTestIdWithText(page_uiElementsList_frameComplexUiElementAsClass_5c57_complexUiElementAsClass_0f36_DataTestId, page_uiElementsList_frameComplexUiElementAsClass_5c57_Indx1_complexUiElementAsClass_0f36_Indx2_Text);
      const uiElementsList_frameComplexUiElementAsClass_5c57_Indx2_complexUiElementAsClass_0f36_Indx1 = this.createDivWithDataTestIdWithText(page_uiElementsList_frameComplexUiElementAsClass_5c57_complexUiElementAsClass_0f36_DataTestId, page_uiElementsList_frameComplexUiElementAsClass_5c57_Indx2_complexUiElementAsClass_0f36_Indx1_Text);
      const uiElementsList_frameComplexUiElementAsClass_5c57_Indx2_complexUiElementAsClass_0f36_Indx2 = this.createDivWithDataTestIdWithText(page_uiElementsList_frameComplexUiElementAsClass_5c57_complexUiElementAsClass_0f36_DataTestId, page_uiElementsList_frameComplexUiElementAsClass_5c57_Indx2_complexUiElementAsClass_0f36_Indx2_Text);


      const uiElementsList_frameComplexUiElementAsClass_5c57_Indx1 =
        this.createFrame({ id: page_uiElementsList_frameComplexUiElementAsClass_5c57_Indx1_Id, elementsArray: [uiElementsList_frameComplexUiElementAsClass_5c57_Indx1_complexUiElementAsClass_0f36_Indx1, uiElementsList_frameComplexUiElementAsClass_5c57_Indx1_complexUiElementAsClass_0f36_Indx2] });
      const uiElementsList_frameComplexUiElementAsClass_5c57_Indx2 =
        this.createFrame({ id: page_uiElementsList_frameComplexUiElementAsClass_5c57_Indx2_Id, elementsArray: [uiElementsList_frameComplexUiElementAsClass_5c57_Indx2_complexUiElementAsClass_0f36_Indx1, uiElementsList_frameComplexUiElementAsClass_5c57_Indx2_complexUiElementAsClass_0f36_Indx2] });


      cell.appendChild(uiElementsList_frameComplexUiElementAsClass_5c57_Indx1);
      cell.appendChild(uiElementsList_frameComplexUiElementAsClass_5c57_Indx2);
    }
  }

  add_Page_UiElementsListOfFrameComplexUiElementsAsClass_5d5a_FrameSimpleUiElementAsInterface_5d5a(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfFrameComplexUiElementsAsClass-frameSimpleUiElementAsInterface");

    if (cell) {
      const guid = "5d5a";
      const page_uiElementsList_frameComplexUiElementAsClass_5d5a_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid, 1);
      const page_uiElementsList_frameComplexUiElementAsClass_5d5a_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid, 2);

      const page_uiElementsList_frameComplexUiElementAsClass_5d5a_frameSimpleUiElementAsInterface_5d5a_DataTestId = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithoutIndex(guid) + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid);
      const page_uiElementsList_frameComplexUiElementAsClass_5d5a_Indx1_frameSimpleUiElementAsInterface_5d5a_DataText = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid, 1) + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid);
      const page_uiElementsList_frameComplexUiElementAsClass_5d5a_Indx2_frameSimpleUiElementAsInterface_5d5a_DataText = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid, 2) + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid);

      const uiElementsList_frameComplexUiElementAsClass_5d5a_Indx1_frameSimpleUiElement_5d5a = this.createFrame(
        {
          dataTestId: page_uiElementsList_frameComplexUiElementAsClass_5d5a_frameSimpleUiElementAsInterface_5d5a_DataTestId, // dataTestId,
          dataText: page_uiElementsList_frameComplexUiElementAsClass_5d5a_Indx1_frameSimpleUiElementAsInterface_5d5a_DataText // dataText
        }
      );

      const uiElementsList_frameComplexUiElementAsClass_5d5a_Indx2_frameSimpleUiElement_5d5a = this.createFrame(
        {
          dataTestId: page_uiElementsList_frameComplexUiElementAsClass_5d5a_frameSimpleUiElementAsInterface_5d5a_DataTestId, // dataTestId,
          dataText: page_uiElementsList_frameComplexUiElementAsClass_5d5a_Indx2_frameSimpleUiElementAsInterface_5d5a_DataText // dataText
        }
      );

      const uiElementsList_frameComplexUiElementAsClass_5d5a_Indx1 =
        this.createFrame({ id: page_uiElementsList_frameComplexUiElementAsClass_5d5a_Indx1_Id, elementsArray: [uiElementsList_frameComplexUiElementAsClass_5d5a_Indx1_frameSimpleUiElement_5d5a] });
      const uiElementsList_frameComplexUiElementAsClass_5d5a_Indx2 =
        this.createFrame({ id: page_uiElementsList_frameComplexUiElementAsClass_5d5a_Indx2_Id, elementsArray: [uiElementsList_frameComplexUiElementAsClass_5d5a_Indx2_frameSimpleUiElement_5d5a] });

      cell.appendChild(uiElementsList_frameComplexUiElementAsClass_5d5a_Indx1);
      cell.appendChild(uiElementsList_frameComplexUiElementAsClass_5d5a_Indx2);
    }
  }

  add_Page_UiElementsListOfFrameComplexUiElementsAsClass_dd66_UiElementsListOfFrameSimpleUiElementsAsInterface_ac68(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfFrameComplexUiElementsAsClass-uiElementsListOfFrameSimpleUiElementsAsInterface");

    if (cell) {
      const guid_dd66 = "dd66";
      const guid_ac68 = "ac68";
      const page_uiElementsList_frameComplexUiElementAsClass_dd66_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_dd66, 1);
      const page_uiElementsList_frameComplexUiElementAsClass_dd66_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_dd66, 2);

      const page_uiElementsList_frameComplexUiElementAsClass_dd66_uiElementsList_frameSimpleUiElementAsInterface_dd66_DataTestId
        = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithoutIndex(guid_dd66) + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithoutIndex(guid_ac68);


      const page_uiElementsList_frameComplexUiElementAsClass_dd66_Indx1_uiElementsList_frameSimpleUiElementAsInterface_ac68_Indx1_DataText
        = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_dd66, 1) + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid_ac68, 1);

      const page_uiElementsList_frameComplexUiElementAsClass_dd66_Indx1_uiElementsList_frameSimpleUiElementAsInterface_ac68_Indx2_DataText
        = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_dd66, 1) + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid_ac68, 2);


      const page_uiElementsList_frameComplexUiElementAsClass_dd66_Indx2_uiElementsList_frameSimpleUiElementAsInterface_ac68_Indx1_DataText
        = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_dd66, 2) + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid_ac68, 1);

      const page_uiElementsList_frameComplexUiElementAsClass_dd66_Indx2_uiElementsList_frameSimpleUiElementAsInterface_ac68_Indx2_DataText
        = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_dd66, 2) + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid_ac68, 2);

      const page_uiElementsList_frameComplexUiElementAsClass_dd66_Indx1_uiElementsList_frameSimpleUiElementAsInterface_ac68_Indx1 = this.createFrame(
        {
          dataTestId: page_uiElementsList_frameComplexUiElementAsClass_dd66_uiElementsList_frameSimpleUiElementAsInterface_dd66_DataTestId, // dataTestId,
          dataText: page_uiElementsList_frameComplexUiElementAsClass_dd66_Indx1_uiElementsList_frameSimpleUiElementAsInterface_ac68_Indx1_DataText // dataText
        }
      );

      const page_uiElementsList_frameComplexUiElementAsClass_dd66_Indx1_uiElementsList_frameSimpleUiElementAsInterface_ac68_Indx2 = this.createFrame(
        {
          dataTestId: page_uiElementsList_frameComplexUiElementAsClass_dd66_uiElementsList_frameSimpleUiElementAsInterface_dd66_DataTestId, // dataTestId,
          dataText: page_uiElementsList_frameComplexUiElementAsClass_dd66_Indx1_uiElementsList_frameSimpleUiElementAsInterface_ac68_Indx2_DataText // dataText
        }
      );

      const page_uiElementsList_frameComplexUiElementAsClass_dd66_Indx2_uiElementsList_frameSimpleUiElementAsInterface_ac68_Indx1 = this.createFrame(
        {
          dataTestId: page_uiElementsList_frameComplexUiElementAsClass_dd66_uiElementsList_frameSimpleUiElementAsInterface_dd66_DataTestId, // dataTestId,
          dataText: page_uiElementsList_frameComplexUiElementAsClass_dd66_Indx2_uiElementsList_frameSimpleUiElementAsInterface_ac68_Indx1_DataText // dataText
        }
      );

      const page_uiElementsList_frameComplexUiElementAsClass_dd66_Indx2_uiElementsList_frameSimpleUiElementAsInterface_ac68_Indx2 = this.createFrame(
        {
          dataTestId: page_uiElementsList_frameComplexUiElementAsClass_dd66_uiElementsList_frameSimpleUiElementAsInterface_dd66_DataTestId, // dataTestId,
          dataText: page_uiElementsList_frameComplexUiElementAsClass_dd66_Indx2_uiElementsList_frameSimpleUiElementAsInterface_ac68_Indx2_DataText // dataText
        }
      );


      const uiElementsList_frameComplexUiElementAsClass_dd66_Indx1 =
        this.createFrame({
          id: page_uiElementsList_frameComplexUiElementAsClass_dd66_Indx1_Id,
          elementsArray: [page_uiElementsList_frameComplexUiElementAsClass_dd66_Indx1_uiElementsList_frameSimpleUiElementAsInterface_ac68_Indx1, page_uiElementsList_frameComplexUiElementAsClass_dd66_Indx1_uiElementsList_frameSimpleUiElementAsInterface_ac68_Indx2]
        });

      const uiElementsList_frameComplexUiElementAsClass_dd66_Indx2 = this.createFrame({
        id: page_uiElementsList_frameComplexUiElementAsClass_dd66_Indx2_Id,
        elementsArray: [page_uiElementsList_frameComplexUiElementAsClass_dd66_Indx2_uiElementsList_frameSimpleUiElementAsInterface_ac68_Indx1, page_uiElementsList_frameComplexUiElementAsClass_dd66_Indx2_uiElementsList_frameSimpleUiElementAsInterface_ac68_Indx2]
      });

      cell.appendChild(uiElementsList_frameComplexUiElementAsClass_dd66_Indx1);
      cell.appendChild(uiElementsList_frameComplexUiElementAsClass_dd66_Indx2);
    }
  }

  add_Page_UiElementsListOfFrameComplexUiElementsAsClass_558a_FrameComplexUiElementAsClass_a401_FrameSimpleUiElementAsInterface_a401(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfFrameComplexUiElementsAsClass-frameComplexUiElementAsClass-frameSimpleUiElementAsInterface");

    if (cell) {
      const guid_558a = "558a";
      const guid_a401 = "a401";

      const page_uiElementsList_frameComplexUiElementAsClass_558a_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_558a, 1);
      const page_uiElementsList_frameComplexUiElementAsClass_558a_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_558a, 2);

      const page_uiElementsList_frameComplexUiElementAsClass_558a_frameComplexUiElementAsClass_a401_DataTestId
        = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithoutIndex(guid_558a) + Const.hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid_a401);

      const page_uiElementsList_frameComplexUiElementAsClass_558a_frameComplexUiElementAsClass_a401_frameSimpleUiElementAsInterface_a401_DataTestId =
        page_uiElementsList_frameComplexUiElementAsClass_558a_frameComplexUiElementAsClass_a401_DataTestId + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid_a401);

      const page_uiElementsList_frameComplexUiElementAsClass_558a_Indx1_frameComplexUiElementAsClass_a401_frameSimpleUiElementAsInterface_a401_DataText = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_558a, 1) + Const.hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid_a401) + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid_a401);
      const page_uiElementsList_frameComplexUiElementAsClass_558a_Indx2_frameComplexUiElementAsClass_a401_frameSimpleUiElementAsInterface_a401_DataText = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_558a, 2) + Const.hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid_a401) + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid_a401);


      const uiElementsList_frameComplexUiElementAsClass_558a_Indx1_complexUiElementAsClass_a401_frameSimpleUiElement_a401 = this.createFrameInFrame(
        {
          dataTestId_frame_parent: page_uiElementsList_frameComplexUiElementAsClass_558a_frameComplexUiElementAsClass_a401_DataTestId,
          dataTestId_frame_child: page_uiElementsList_frameComplexUiElementAsClass_558a_frameComplexUiElementAsClass_a401_frameSimpleUiElementAsInterface_a401_DataTestId,
          dataText_frame_child: page_uiElementsList_frameComplexUiElementAsClass_558a_Indx1_frameComplexUiElementAsClass_a401_frameSimpleUiElementAsInterface_a401_DataText
        }
      );

      const uiElementsList_frameComplexUiElementAsClass_558a_Indx2_complexUiElementAsClass_a401_frameSimpleUiElement_a401 = this.createFrameInFrame(
        {
          dataTestId_frame_parent: page_uiElementsList_frameComplexUiElementAsClass_558a_frameComplexUiElementAsClass_a401_DataTestId,
          dataTestId_frame_child: page_uiElementsList_frameComplexUiElementAsClass_558a_frameComplexUiElementAsClass_a401_frameSimpleUiElementAsInterface_a401_DataTestId,
          dataText_frame_child: page_uiElementsList_frameComplexUiElementAsClass_558a_Indx2_frameComplexUiElementAsClass_a401_frameSimpleUiElementAsInterface_a401_DataText
        }
      );

      const uiElementsList_frameComplexUiElementAsClass_558a_Indx1 =
        this.createFrame({ id: page_uiElementsList_frameComplexUiElementAsClass_558a_Indx1_Id, elementsArray: [uiElementsList_frameComplexUiElementAsClass_558a_Indx1_complexUiElementAsClass_a401_frameSimpleUiElement_a401] });
      const uiElementsList_frameComplexUiElementAsClass_558a_Indx2 =
        this.createFrame({ id: page_uiElementsList_frameComplexUiElementAsClass_558a_Indx2_Id, elementsArray: [uiElementsList_frameComplexUiElementAsClass_558a_Indx2_complexUiElementAsClass_a401_frameSimpleUiElement_a401] });

      cell.appendChild(uiElementsList_frameComplexUiElementAsClass_558a_Indx1);
      cell.appendChild(uiElementsList_frameComplexUiElementAsClass_558a_Indx2);
    }
  }

  add_Page_UiElementsListOfFrameComplexUiElementsAsClass_4ffa_ShadowRootHostSimpleUiElementAsInterface_4ffa(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfFrameComplexUiElementsAsClass-shadowRootHostSimpleUiElementAsInterface");

    if (cell) {
      const guid = "4ffa";
      const page_uiElementsList_frameComplexUiElementAsClass_4ffa_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid, 1);
      const page_uiElementsList_frameComplexUiElementAsClass_4ffa_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid, 2);

      const page_uiElementsList_frameComplexUiElementAsClass_4ffa_shadowRootHostSimpleUiElementAsInterface_4ffa_DataTestId = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithoutIndex(guid) + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid);
      const page_uiElementsList_frameComplexUiElementAsClass_4ffa_Indx1_shadowRootHostSimpleUiElementAsInterface_4ffa_DataText = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid, 1) + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid);
      const page_uiElementsList_frameComplexUiElementAsClass_4ffa_Indx2_shadowRootHostSimpleUiElementAsInterface_4ffa_DataText = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid, 2) + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid);

      const uiElementsList_frameComplexUiElementAsClass_4ffa_Indx1_shadowRootHostSimpleUiElement_4ffa = this.createShadowRootHost(
        {
          dataTestId: page_uiElementsList_frameComplexUiElementAsClass_4ffa_shadowRootHostSimpleUiElementAsInterface_4ffa_DataTestId, // dataTestId,
          dataText: page_uiElementsList_frameComplexUiElementAsClass_4ffa_Indx1_shadowRootHostSimpleUiElementAsInterface_4ffa_DataText // dataText
        }
      );

      const uiElementsList_frameComplexUiElementAsClass_4ffa_Indx2_shadowRootHostSimpleUiElement_4ffa = this.createShadowRootHost(
        {
          dataTestId: page_uiElementsList_frameComplexUiElementAsClass_4ffa_shadowRootHostSimpleUiElementAsInterface_4ffa_DataTestId, // dataTestId,
          dataText: page_uiElementsList_frameComplexUiElementAsClass_4ffa_Indx2_shadowRootHostSimpleUiElementAsInterface_4ffa_DataText // dataText
        }
      );

      const uiElementsList_frameComplexUiElementAsClass_4ffa_Indx1
        = this.createFrame({ id: page_uiElementsList_frameComplexUiElementAsClass_4ffa_Indx1_Id, elementsArray: [uiElementsList_frameComplexUiElementAsClass_4ffa_Indx1_shadowRootHostSimpleUiElement_4ffa] });
      const uiElementsList_frameComplexUiElementAsClass_4ffa_Indx2 =
        this.createFrame({ id: page_uiElementsList_frameComplexUiElementAsClass_4ffa_Indx2_Id, elementsArray: [uiElementsList_frameComplexUiElementAsClass_4ffa_Indx2_shadowRootHostSimpleUiElement_4ffa] });

      cell.appendChild(uiElementsList_frameComplexUiElementAsClass_4ffa_Indx1);
      cell.appendChild(uiElementsList_frameComplexUiElementAsClass_4ffa_Indx2);
    }
  }

  add_Page_UiElementsListOfFrameComplexUiElementsAsClass_93c7_UiElementsListOfShadowRootHostSimpleUiElementsAsInterface_7580(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfFrameComplexUiElementsAsClass-uiElementsListOfShadowRootHostSimpleUiElementsAsInterface");

    if (cell) {
      const guid_93c7 = "93c7";
      const guid_7580 = "7580";
      const page_uiElementsList_frameComplexUiElementAsClass_93c7_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_93c7, 1);
      const page_uiElementsList_frameComplexUiElementAsClass_93c7_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_93c7, 2);

      const page_uiElementsList_frameComplexUiElementAsClass_93c7_uiElementsList_shadowRootHostSimpleUiElementAsInterface_93c7_DataTestId
        = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithoutIndex(guid_93c7) + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithoutIndex(guid_7580);


      const page_uiElementsList_frameComplexUiElementAsClass_93c7_Indx1_uiElementsList_shadowRootHostSimpleUiElementAsInterface_7580_Indx1_DataText
        = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_93c7, 1) + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid_7580, 1);

      const page_uiElementsList_frameComplexUiElementAsClass_93c7_Indx1_uiElementsList_shadowRootHostSimpleUiElementAsInterface_7580_Indx2_DataText
        = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_93c7, 1) + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid_7580, 2);


      const page_uiElementsList_frameComplexUiElementAsClass_93c7_Indx2_uiElementsList_shadowRootHostSimpleUiElementAsInterface_7580_Indx1_DataText
        = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_93c7, 2) + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid_7580, 1);

      const page_uiElementsList_frameComplexUiElementAsClass_93c7_Indx2_uiElementsList_shadowRootHostSimpleUiElementAsInterface_7580_Indx2_DataText
        = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid_93c7, 2) + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid_7580, 2);


      const page_uiElementsList_frameComplexUiElementAsClass_93c7_Indx1_uiElementsList_shadowRootHostSimpleUiElementAsInterface_7580_Indx1 = this.createShadowRootHost(
        {
          dataTestId: page_uiElementsList_frameComplexUiElementAsClass_93c7_uiElementsList_shadowRootHostSimpleUiElementAsInterface_93c7_DataTestId, // dataTestId,
          dataText: page_uiElementsList_frameComplexUiElementAsClass_93c7_Indx1_uiElementsList_shadowRootHostSimpleUiElementAsInterface_7580_Indx1_DataText // dataText
        }
      );

      const page_uiElementsList_frameComplexUiElementAsClass_93c7_Indx1_uiElementsList_shadowRootHostSimpleUiElementAsInterface_7580_Indx2 = this.createShadowRootHost(
        {
          dataTestId: page_uiElementsList_frameComplexUiElementAsClass_93c7_uiElementsList_shadowRootHostSimpleUiElementAsInterface_93c7_DataTestId, // dataTestId,
          dataText: page_uiElementsList_frameComplexUiElementAsClass_93c7_Indx1_uiElementsList_shadowRootHostSimpleUiElementAsInterface_7580_Indx2_DataText // dataText
        }
      );

      const page_uiElementsList_frameComplexUiElementAsClass_93c7_Indx2_uiElementsList_shadowRootHostSimpleUiElementAsInterface_7580_Indx1 = this.createShadowRootHost(
        {
          dataTestId: page_uiElementsList_frameComplexUiElementAsClass_93c7_uiElementsList_shadowRootHostSimpleUiElementAsInterface_93c7_DataTestId, // dataTestId,
          dataText: page_uiElementsList_frameComplexUiElementAsClass_93c7_Indx2_uiElementsList_shadowRootHostSimpleUiElementAsInterface_7580_Indx1_DataText // dataText
        }
      );

      const page_uiElementsList_frameComplexUiElementAsClass_93c7_Indx2_uiElementsList_shadowRootHostSimpleUiElementAsInterface_7580_Indx2 = this.createShadowRootHost(
        {
          dataTestId: page_uiElementsList_frameComplexUiElementAsClass_93c7_uiElementsList_shadowRootHostSimpleUiElementAsInterface_93c7_DataTestId, // dataTestId,
          dataText: page_uiElementsList_frameComplexUiElementAsClass_93c7_Indx2_uiElementsList_shadowRootHostSimpleUiElementAsInterface_7580_Indx2_DataText // dataText
        }
      );

      const uiElementsList_frameComplexUiElementAsClass_93c7_Indx1 =
        this.createFrame({
          id: page_uiElementsList_frameComplexUiElementAsClass_93c7_Indx1_Id,
          elementsArray: [page_uiElementsList_frameComplexUiElementAsClass_93c7_Indx1_uiElementsList_shadowRootHostSimpleUiElementAsInterface_7580_Indx1, page_uiElementsList_frameComplexUiElementAsClass_93c7_Indx1_uiElementsList_shadowRootHostSimpleUiElementAsInterface_7580_Indx2]
        });
      const uiElementsList_frameComplexUiElementAsClass_93c7_Indx2 =
        this.createFrame({
        id: page_uiElementsList_frameComplexUiElementAsClass_93c7_Indx2_Id,
          elementsArray: [page_uiElementsList_frameComplexUiElementAsClass_93c7_Indx2_uiElementsList_shadowRootHostSimpleUiElementAsInterface_7580_Indx1, page_uiElementsList_frameComplexUiElementAsClass_93c7_Indx2_uiElementsList_shadowRootHostSimpleUiElementAsInterface_7580_Indx2]
      });

      cell.appendChild(uiElementsList_frameComplexUiElementAsClass_93c7_Indx1);
      cell.appendChild(uiElementsList_frameComplexUiElementAsClass_93c7_Indx2);
    }
  }

  add_Page_UiElementsListOfFrameComplexUiElementsAsClass_76f1_ShadowRootHostComplexUiElementAsClass_76f1_ShadowRootHostSimpleUiElementAsInterface_76f1(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfFrameComplexUiElementsAsClass-shadowRootHostComplexUiElementAsClass-shadowRootHostSimpleUiElementAsInterface");

    if (cell) {
      const guid = "76f1";
      const page_uiElementsList_frameComplexUiElementAsClass_76f1_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid, 1);
      const page_uiElementsList_frameComplexUiElementAsClass_76f1_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid, 2);

      const page_uiElementsList_frameComplexUiElementAsClass_76f1_shadowRootHostComplexUiElementAsClass_76f1_DataTestId
        = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithoutIndex(guid) + Const.hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid);

      const page_uiElementsList_frameComplexUiElementAsClass_76f1_shadowRootHostComplexUiElementAsClass_76f1_shadowRootHostSimpleUiElementAsInterface_76f1_DataTestId =
        page_uiElementsList_frameComplexUiElementAsClass_76f1_shadowRootHostComplexUiElementAsClass_76f1_DataTestId + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid);

      const page_uiElementsList_frameComplexUiElementAsClass_76f1_Indx1_shadowRootHostComplexUiElementAsClass_76f1_shadowRootHostSimpleUiElementAsInterface_76f1_DataText = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid, 1) + Const.hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid) + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid);
      const page_uiElementsList_frameComplexUiElementAsClass_76f1_Indx2_shadowRootHostComplexUiElementAsClass_76f1_shadowRootHostSimpleUiElementAsInterface_76f1_DataText = Const.page_hyphenRightArrow + this.getUiElementsListFrameComplexUiElementAsClassWithId(guid, 2) + Const.hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid) + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid);

      const uiElementsList_frameComplexUiElementAsClass_76f1_Indx1_complexUiElementAsClass_76f1_shadowRootHostSimpleUiElement_76f1 = this.createShadowRootHostInShadowRootHost(
        {
          dataTestId_shadowRootHost_parent: page_uiElementsList_frameComplexUiElementAsClass_76f1_shadowRootHostComplexUiElementAsClass_76f1_DataTestId,
          dataTestId_shadowRootHost_child: page_uiElementsList_frameComplexUiElementAsClass_76f1_shadowRootHostComplexUiElementAsClass_76f1_shadowRootHostSimpleUiElementAsInterface_76f1_DataTestId,
          dataText_shadowRootHost_child: page_uiElementsList_frameComplexUiElementAsClass_76f1_Indx1_shadowRootHostComplexUiElementAsClass_76f1_shadowRootHostSimpleUiElementAsInterface_76f1_DataText
        }
      );

      const uiElementsList_frameComplexUiElementAsClass_76f1_Indx2_complexUiElementAsClass_76f1_shadowRootHostSimpleUiElement_76f1 = this.createShadowRootHostInShadowRootHost(
        {
          dataTestId_shadowRootHost_parent: page_uiElementsList_frameComplexUiElementAsClass_76f1_shadowRootHostComplexUiElementAsClass_76f1_DataTestId,
          dataTestId_shadowRootHost_child: page_uiElementsList_frameComplexUiElementAsClass_76f1_shadowRootHostComplexUiElementAsClass_76f1_shadowRootHostSimpleUiElementAsInterface_76f1_DataTestId,
          dataText_shadowRootHost_child: page_uiElementsList_frameComplexUiElementAsClass_76f1_Indx2_shadowRootHostComplexUiElementAsClass_76f1_shadowRootHostSimpleUiElementAsInterface_76f1_DataText
        }
      );

      const uiElementsList_frameComplexUiElementAsClass_76f1_Indx1 =
        this.createFrame({
          id: page_uiElementsList_frameComplexUiElementAsClass_76f1_Indx1_Id,
          elementsArray: [uiElementsList_frameComplexUiElementAsClass_76f1_Indx1_complexUiElementAsClass_76f1_shadowRootHostSimpleUiElement_76f1]
        });
      const uiElementsList_frameComplexUiElementAsClass_76f1_Indx2 = this.createFrame({
        id: page_uiElementsList_frameComplexUiElementAsClass_76f1_Indx2_Id,
        elementsArray: [uiElementsList_frameComplexUiElementAsClass_76f1_Indx2_complexUiElementAsClass_76f1_shadowRootHostSimpleUiElement_76f1]
      });

      cell.appendChild(uiElementsList_frameComplexUiElementAsClass_76f1_Indx1);
      cell.appendChild(uiElementsList_frameComplexUiElementAsClass_76f1_Indx2);
    }
  }
}
