import { Component, ViewEncapsulation, AfterViewInit, Renderer2 } from '@angular/core';
import { Const } from '../Const';
import { _getShadowRoot } from '@angular/cdk/platform';
import { PgTaQaTestPageSearchBaseComponent } from '../pg-ta-qa-test-page-search-base/pg-ta-qa-test-page-search-base';

@Component({
  selector: 'app-pg-ta-qa-test-page-search-rel-to-list-of-complex-uielements',
  templateUrl: './pg-ta-qa-test-page-search-rel-to-list-of-complex-uielements.component.html',
  styleUrls: ['./pg-ta-qa-test-page-search-rel-to-list-of-complex-uielements.component.css'],
})

export class PgTaQaTestPageSearchRelativeToListOfComplexUiElementsComponent extends PgTaQaTestPageSearchBaseComponent implements AfterViewInit {
  constructor(protected renderer: Renderer2) {
    super(renderer); // Call the base class constructor
  }

  Page_UiElementsList_Of_Complex_UiElements_As_Class_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.Simple_UiElement_As_Interface;
  Page_UiElementsList_Of_Complex_UiElements_As_Class_Complex_UiElement_As_Class_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.Complex_UiElement_As_Class;
  Page_UiElementsList_Of_Complex_UiElements_As_Class_UiElementsList_Of_Simple_UiElements_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_Simple_UiElements_As_Interface;
  Page_UiElementsList_Of_Complex_UiElements_As_Class_UiElementsList_Of_Complex_UiElements_As_Class_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_Complex_UiElements_As_Class;
  Page_UiElementsList_Of_Complex_UiElements_As_Class_Frame_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.Frame_Simple_UiElement_As_Interface;
  Page_UiElementsList_Of_Complex_UiElements_As_Class_UiElementsList_Of_Frame_Simple_UiElements_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_Frame_Simple_UiElements_As_Interface;
  Page_UiElementsList_Of_Complex_UiElements_As_Class_Frame_Complex_UiElement_As_Class_Frame_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Simple_UiElement_As_Interface;
  Page_UiElementsList_Of_Complex_UiElements_As_Class_ShadowRootHost_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Simple_UiElement_As_Interface;
  Page_UiElementsList_Of_Complex_UiElements_As_Class_UiElementsList_Of_ShadowRootHost_Simple_UiElements_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_ShadowRootHost_Simple_UiElements_As_Interface;
  Page_UiElementsList_Of_Complex_UiElements_As_Class_ShadowRootHost_Complex_UiElement_As_Class_ShadowRootHost_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Simple_UiElement_As_Interface;


  ngAfterViewInit(): void {
    this.add_Page_UiElementsListOfComplexUiElementsAsClass_8921_SimpleUiElementAsInterface_8921();
    this.add_Page_UiElementsListOfComplexUiElementsAsClass_8e8c_ComplexUiElementAsClass_d543();
    this.add_Page_UiElementsListOfComplexUiElementsAsClass_79c4_UiElementsListOfSimpleUiElementsAsInterface_5bea();
    this.add_Page_UiElementsListOfComplexUiElementsAsClass_c0d6_UiElementsListOfComplexUiElementsAsClass_9400();
    this.add_Page_UiElementsListOfComplexUiElementsAsClass_4596_FrameSimpleUiElementAsInterface_4596();
    this.add_Page_UiElementsListOfComplexUiElementsAsClass_9240_UiElementsListOfFrameSimpleUiElementsAsInterface_07b9();
    this.add_Page_UiElementsListOfComplexUiElementsAsClass_68b1_FrameComplexUiElementAsClass_68b1_FrameSimpleUiElementAsInterface_68b1();
    this.add_Page_UiElementsListOfComplexUiElementsAsClass_52fa_ShadowRootHostSimpleUiElementAsInterface_52fa();
    this.add_Page_UiElementsListOfComplexUiElementsAsClass_d413_UiElementsListOfShadowRootHostSimpleUiElementsAsInterface_a018();
    this.add_Page_UiElementsListOfComplexUiElementsAsClass_49e5_ShadowRootHostComplexUiElementAsClass_49e5_ShadowRootHostSimpleUiElementAsInterface_49e5();
  }

  add_Page_UiElementsListOfComplexUiElementsAsClass_8921_SimpleUiElementAsInterface_8921(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfComplexUiElementsAsClass-simpleUiElementAsInterface");

    if (cell) {
      const guid = "8921";
      const page_uiElementsList_complexUiElementAsClass_8921_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid, 1);
      const page_uiElementsList_complexUiElementAsClass_8921_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid, 2);

      const page_uiElementsList_complexUiElementAsClass_8921_simpleUiElementAsInterface_8921_Name = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithoutIndex(guid) + Const.hyphenRightArrow + this.getSimpleUiElementAsInterfaceWithId(guid);

      const page_uiElementsList_complexUiElementAsClass_8921_Indx1_simpleUiElementAsInterface_8921_Text = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid, 1) + Const.hyphenRightArrow + this.getSimpleUiElementAsInterfaceWithId(guid);
      const page_uiElementsList_complexUiElementAsClass_8921_Indx2_simpleUiElementAsInterface_8921_Text = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid, 2) + Const.hyphenRightArrow + this.getSimpleUiElementAsInterfaceWithId(guid);

      const uiElementsList_complexUiElementAsClass_8921_Indx1 = this.createDiv(page_uiElementsList_complexUiElementAsClass_8921_Indx1_Id);
      const uiElementsList_complexUiElementAsClass_8921_Indx2 = this.createDiv(page_uiElementsList_complexUiElementAsClass_8921_Indx2_Id);

      const uiElementsList_complexUiElementAsClass_8921_Indx1_simpleUiElement_8921 = this.createButtonWithName(page_uiElementsList_complexUiElementAsClass_8921_simpleUiElementAsInterface_8921_Name, page_uiElementsList_complexUiElementAsClass_8921_Indx1_simpleUiElementAsInterface_8921_Text);
      const uiElementsList_complexUiElementAsClass_8921_Indx2_simpleUiElement_8921 = this.createButtonWithName(page_uiElementsList_complexUiElementAsClass_8921_simpleUiElementAsInterface_8921_Name, page_uiElementsList_complexUiElementAsClass_8921_Indx2_simpleUiElementAsInterface_8921_Text);

      uiElementsList_complexUiElementAsClass_8921_Indx1.appendChild(uiElementsList_complexUiElementAsClass_8921_Indx1_simpleUiElement_8921);
      uiElementsList_complexUiElementAsClass_8921_Indx2.appendChild(uiElementsList_complexUiElementAsClass_8921_Indx2_simpleUiElement_8921);

      cell.appendChild(uiElementsList_complexUiElementAsClass_8921_Indx1);
      cell.appendChild(uiElementsList_complexUiElementAsClass_8921_Indx2);
    }
  }


  add_Page_UiElementsListOfComplexUiElementsAsClass_8e8c_ComplexUiElementAsClass_d543(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfComplexUiElementsAsClass-complexUiElementAsClass");

    if (cell) {
      const guid_8e8c = "8e8c";
      const guid_d543 = "d543";
      const page_uiElementsList_complexUiElementAsClass_8e8c_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_8e8c, 1);
      const page_uiElementsList_complexUiElementAsClass_8e8c_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_8e8c, 2);

      const page_uiElementsList_complexUiElementAsClass_8e8c_complexUiElementAsClass_d543_DataTestId = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithoutIndex(guid_8e8c) + Const.hyphenRightArrow + this.getComplexUiElementAsClassWithId(guid_d543);

      const page_uiElementsList_complexUiElementAsClass_8e8c_Indx1_complexUiElementAsClass_d543_Text = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_8e8c, 1) + Const.hyphenRightArrow + this.getComplexUiElementAsClassWithId(guid_d543);
      const page_uiElementsList_complexUiElementAsClass_8e8c_Indx2_complexUiElementAsClass_d543_Text = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_8e8c, 2) + Const.hyphenRightArrow + this.getComplexUiElementAsClassWithId(guid_d543);

      const uiElementsList_complexUiElementAsClass_8e8c_Indx1 = this.createDiv(page_uiElementsList_complexUiElementAsClass_8e8c_Indx1_Id);
      const uiElementsList_complexUiElementAsClass_8e8c_Indx2 = this.createDiv(page_uiElementsList_complexUiElementAsClass_8e8c_Indx2_Id);

      const uiElementsList_complexUiElementAsClass_8e8c_Indx1_complexUiElement_8e8c = this.createDivWithDataTestIdWithText(page_uiElementsList_complexUiElementAsClass_8e8c_complexUiElementAsClass_d543_DataTestId, page_uiElementsList_complexUiElementAsClass_8e8c_Indx1_complexUiElementAsClass_d543_Text);
      const uiElementsList_complexUiElementAsClass_8e8c_Indx2_complexUiElement_8e8c = this.createDivWithDataTestIdWithText(page_uiElementsList_complexUiElementAsClass_8e8c_complexUiElementAsClass_d543_DataTestId, page_uiElementsList_complexUiElementAsClass_8e8c_Indx2_complexUiElementAsClass_d543_Text);

      uiElementsList_complexUiElementAsClass_8e8c_Indx1.appendChild(uiElementsList_complexUiElementAsClass_8e8c_Indx1_complexUiElement_8e8c);
      uiElementsList_complexUiElementAsClass_8e8c_Indx2.appendChild(uiElementsList_complexUiElementAsClass_8e8c_Indx2_complexUiElement_8e8c);

      cell.appendChild(uiElementsList_complexUiElementAsClass_8e8c_Indx1);
      cell.appendChild(uiElementsList_complexUiElementAsClass_8e8c_Indx2);
    }
  }

  add_Page_UiElementsListOfComplexUiElementsAsClass_79c4_UiElementsListOfSimpleUiElementsAsInterface_5bea(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfComplexUiElementsAsClass-uiElementsListOfSimpleUiElementsAsInterface");

    if (cell) {
      const guid_79c4 = "79c4";
      const guid_5bea = "5bea";
      const page_uiElementsList_complexUiElementAsClass_79c4_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_79c4, 1);
      const page_uiElementsList_complexUiElementAsClass_79c4_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_79c4, 2);

      const page_uiElementsList_complexUiElementAsClass_79c4_simpleUiElementAsInterface_5bea_Name = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithoutIndex(guid_79c4) + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithIdWithoutIndex(guid_5bea);

      const page_uiElementsList_complexUiElementAsClass_79c4_Indx1_simpleUiElementAsInterface_5bea_Indx1_Text = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_79c4, 1) + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithId(guid_5bea, 1);
      const page_uiElementsList_complexUiElementAsClass_79c4_Indx1_simpleUiElementAsInterface_5bea_Indx2_Text = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_79c4, 1) + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithId(guid_5bea, 2);
      const page_uiElementsList_complexUiElementAsClass_79c4_Indx2_simpleUiElementAsInterface_5bea_Indx1_Text = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_79c4, 2) + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithId(guid_5bea, 1);
      const page_uiElementsList_complexUiElementAsClass_79c4_Indx2_simpleUiElementAsInterface_5bea_Indx2_Text = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_79c4, 2) + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithId(guid_5bea, 2);

      const uiElementsList_complexUiElementAsClass_79c4_Indx1 = this.createDiv(page_uiElementsList_complexUiElementAsClass_79c4_Indx1_Id);
      const uiElementsList_complexUiElementAsClass_79c4_Indx2 = this.createDiv(page_uiElementsList_complexUiElementAsClass_79c4_Indx2_Id);

      const uiElementsList_complexUiElementAsClass_79c4_Indx1_simpleUiElementAsInterface_5bea_Indx1 = this.createButtonWithName(page_uiElementsList_complexUiElementAsClass_79c4_simpleUiElementAsInterface_5bea_Name, page_uiElementsList_complexUiElementAsClass_79c4_Indx1_simpleUiElementAsInterface_5bea_Indx1_Text);
      const uiElementsList_complexUiElementAsClass_79c4_Indx1_simpleUiElementAsInterface_5bea_Indx2 = this.createButtonWithName(page_uiElementsList_complexUiElementAsClass_79c4_simpleUiElementAsInterface_5bea_Name, page_uiElementsList_complexUiElementAsClass_79c4_Indx1_simpleUiElementAsInterface_5bea_Indx2_Text);
      const uiElementsList_complexUiElementAsClass_79c4_Indx2_simpleUiElementAsInterface_5bea_Indx1 = this.createButtonWithName(page_uiElementsList_complexUiElementAsClass_79c4_simpleUiElementAsInterface_5bea_Name, page_uiElementsList_complexUiElementAsClass_79c4_Indx2_simpleUiElementAsInterface_5bea_Indx1_Text);
      const uiElementsList_complexUiElementAsClass_79c4_Indx2_simpleUiElementAsInterface_5bea_Indx2 = this.createButtonWithName(page_uiElementsList_complexUiElementAsClass_79c4_simpleUiElementAsInterface_5bea_Name, page_uiElementsList_complexUiElementAsClass_79c4_Indx2_simpleUiElementAsInterface_5bea_Indx2_Text);

      uiElementsList_complexUiElementAsClass_79c4_Indx1.appendChild(uiElementsList_complexUiElementAsClass_79c4_Indx1_simpleUiElementAsInterface_5bea_Indx1);
      uiElementsList_complexUiElementAsClass_79c4_Indx1.appendChild(uiElementsList_complexUiElementAsClass_79c4_Indx1_simpleUiElementAsInterface_5bea_Indx2);

      uiElementsList_complexUiElementAsClass_79c4_Indx2.appendChild(uiElementsList_complexUiElementAsClass_79c4_Indx2_simpleUiElementAsInterface_5bea_Indx1);
      uiElementsList_complexUiElementAsClass_79c4_Indx2.appendChild(uiElementsList_complexUiElementAsClass_79c4_Indx2_simpleUiElementAsInterface_5bea_Indx2);

      cell.appendChild(uiElementsList_complexUiElementAsClass_79c4_Indx1);
      cell.appendChild(uiElementsList_complexUiElementAsClass_79c4_Indx2);
    }
  }

  add_Page_UiElementsListOfComplexUiElementsAsClass_c0d6_UiElementsListOfComplexUiElementsAsClass_9400(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfComplexUiElementsAsClass-uiElementsListOfComplexUiElementsAsClass");

    if (cell) {
      const guid_c0d6 = "c0d6";
      const guid_9400 = "9400";
      const page_uiElementsList_complexUiElementAsClass_c0d6_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_c0d6, 1);
      const page_uiElementsList_complexUiElementAsClass_c0d6_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_c0d6, 2);

      const page_uiElementsList_complexUiElementAsClass_c0d6_complexUiElementAsClass_9400_DataTestId = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithoutIndex(guid_c0d6) + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithoutIndex(guid_9400);

      const page_uiElementsList_complexUiElementAsClass_c0d6_Indx1_complexUiElementAsClass_9400_Indx1_Text = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_c0d6, 1) + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_9400, 1);
      const page_uiElementsList_complexUiElementAsClass_c0d6_Indx1_complexUiElementAsClass_9400_Indx2_Text = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_c0d6, 1) + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_9400, 2);
      const page_uiElementsList_complexUiElementAsClass_c0d6_Indx2_complexUiElementAsClass_9400_Indx1_Text = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_c0d6, 2) + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_9400, 1);
      const page_uiElementsList_complexUiElementAsClass_c0d6_Indx2_complexUiElementAsClass_9400_Indx2_Text = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_c0d6, 2) + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_9400, 2);

      const uiElementsList_complexUiElementAsClass_c0d6_Indx1 = this.createDiv(page_uiElementsList_complexUiElementAsClass_c0d6_Indx1_Id);
      const uiElementsList_complexUiElementAsClass_c0d6_Indx2 = this.createDiv(page_uiElementsList_complexUiElementAsClass_c0d6_Indx2_Id);

      const uiElementsList_complexUiElementAsClass_c0d6_Indx1_complexUiElementAsClass_9400_Indx1 = this.createDivWithDataTestIdWithText(page_uiElementsList_complexUiElementAsClass_c0d6_complexUiElementAsClass_9400_DataTestId, page_uiElementsList_complexUiElementAsClass_c0d6_Indx1_complexUiElementAsClass_9400_Indx1_Text);
      const uiElementsList_complexUiElementAsClass_c0d6_Indx1_complexUiElementAsClass_9400_Indx2 = this.createDivWithDataTestIdWithText(page_uiElementsList_complexUiElementAsClass_c0d6_complexUiElementAsClass_9400_DataTestId, page_uiElementsList_complexUiElementAsClass_c0d6_Indx1_complexUiElementAsClass_9400_Indx2_Text);
      const uiElementsList_complexUiElementAsClass_c0d6_Indx2_complexUiElementAsClass_9400_Indx1 = this.createDivWithDataTestIdWithText(page_uiElementsList_complexUiElementAsClass_c0d6_complexUiElementAsClass_9400_DataTestId, page_uiElementsList_complexUiElementAsClass_c0d6_Indx2_complexUiElementAsClass_9400_Indx1_Text);
      const uiElementsList_complexUiElementAsClass_c0d6_Indx2_complexUiElementAsClass_9400_Indx2 = this.createDivWithDataTestIdWithText(page_uiElementsList_complexUiElementAsClass_c0d6_complexUiElementAsClass_9400_DataTestId, page_uiElementsList_complexUiElementAsClass_c0d6_Indx2_complexUiElementAsClass_9400_Indx2_Text);

      uiElementsList_complexUiElementAsClass_c0d6_Indx1.appendChild(uiElementsList_complexUiElementAsClass_c0d6_Indx1_complexUiElementAsClass_9400_Indx1);
      uiElementsList_complexUiElementAsClass_c0d6_Indx1.appendChild(uiElementsList_complexUiElementAsClass_c0d6_Indx1_complexUiElementAsClass_9400_Indx2);

      uiElementsList_complexUiElementAsClass_c0d6_Indx2.appendChild(uiElementsList_complexUiElementAsClass_c0d6_Indx2_complexUiElementAsClass_9400_Indx1);
      uiElementsList_complexUiElementAsClass_c0d6_Indx2.appendChild(uiElementsList_complexUiElementAsClass_c0d6_Indx2_complexUiElementAsClass_9400_Indx2);

      cell.appendChild(uiElementsList_complexUiElementAsClass_c0d6_Indx1);
      cell.appendChild(uiElementsList_complexUiElementAsClass_c0d6_Indx2);
    }
  }

  add_Page_UiElementsListOfComplexUiElementsAsClass_4596_FrameSimpleUiElementAsInterface_4596(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfComplexUiElementsAsClass-frameSimpleUiElementAsInterface");

    if (cell) {
      const guid = "4596";
      const page_uiElementsList_complexUiElementAsClass_4596_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid, 1);
      const page_uiElementsList_complexUiElementAsClass_4596_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid, 2);

      const page_uiElementsList_complexUiElementAsClass_4596_frameSimpleUiElementAsInterface_4596_DataTestId = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithoutIndex(guid) + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid);
      const page_uiElementsList_complexUiElementAsClass_4596_Indx1_frameSimpleUiElementAsInterface_4596_DataText = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid, 1) + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid);
      const page_uiElementsList_complexUiElementAsClass_4596_Indx2_frameSimpleUiElementAsInterface_4596_DataText = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid, 2) + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid);

      const uiElementsList_complexUiElementAsClass_4596_Indx1 = this.createDiv(page_uiElementsList_complexUiElementAsClass_4596_Indx1_Id);
      const uiElementsList_complexUiElementAsClass_4596_Indx2 = this.createDiv(page_uiElementsList_complexUiElementAsClass_4596_Indx2_Id);

      const uiElementsList_complexUiElementAsClass_4596_Indx1_frameSimpleUiElement_4596 = this.createFrame(
        {
          dataTestId: page_uiElementsList_complexUiElementAsClass_4596_frameSimpleUiElementAsInterface_4596_DataTestId, // dataTestId,
          dataText: page_uiElementsList_complexUiElementAsClass_4596_Indx1_frameSimpleUiElementAsInterface_4596_DataText // dataText
        }
      );

      const uiElementsList_complexUiElementAsClass_4596_Indx2_frameSimpleUiElement_4596 = this.createFrame(
        {
          dataTestId: page_uiElementsList_complexUiElementAsClass_4596_frameSimpleUiElementAsInterface_4596_DataTestId, // dataTestId,
          dataText: page_uiElementsList_complexUiElementAsClass_4596_Indx2_frameSimpleUiElementAsInterface_4596_DataText // dataText
        }
      );

      uiElementsList_complexUiElementAsClass_4596_Indx1.appendChild(uiElementsList_complexUiElementAsClass_4596_Indx1_frameSimpleUiElement_4596);
      uiElementsList_complexUiElementAsClass_4596_Indx2.appendChild(uiElementsList_complexUiElementAsClass_4596_Indx2_frameSimpleUiElement_4596);

      cell.appendChild(uiElementsList_complexUiElementAsClass_4596_Indx1);
      cell.appendChild(uiElementsList_complexUiElementAsClass_4596_Indx2);
    }
  }

  add_Page_UiElementsListOfComplexUiElementsAsClass_9240_UiElementsListOfFrameSimpleUiElementsAsInterface_07b9(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfComplexUiElementsAsClass-uiElementsListOfFrameSimpleUiElementsAsInterface");

    if (cell) {
      const guid_9240 = "9240";
      const guid_07b9 = "07b9";
      const page_uiElementsList_complexUiElementAsClass_9240_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_9240, 1);
      const page_uiElementsList_complexUiElementAsClass_9240_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_9240, 2);

      const page_uiElementsList_complexUiElementAsClass_9240_uiElementsList_frameSimpleUiElementAsInterface_9240_DataTestId
        = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithoutIndex(guid_9240) + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithoutIndex(guid_07b9);


      const page_uiElementsList_complexUiElementAsClass_9240_Indx1_uiElementsList_frameSimpleUiElementAsInterface_07b9_Indx1_DataText
        = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_9240, 1) + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid_07b9, 1);

      const page_uiElementsList_complexUiElementAsClass_9240_Indx1_uiElementsList_frameSimpleUiElementAsInterface_07b9_Indx2_DataText
        = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_9240, 1) + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid_07b9, 2);


      const page_uiElementsList_complexUiElementAsClass_9240_Indx2_uiElementsList_frameSimpleUiElementAsInterface_07b9_Indx1_DataText
        = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_9240, 2) + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid_07b9, 1);

      const page_uiElementsList_complexUiElementAsClass_9240_Indx2_uiElementsList_frameSimpleUiElementAsInterface_07b9_Indx2_DataText
        = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_9240, 2) + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid_07b9, 2);

      const uiElementsList_complexUiElementAsClass_9240_Indx1 = this.createDiv(page_uiElementsList_complexUiElementAsClass_9240_Indx1_Id);
      const uiElementsList_complexUiElementAsClass_9240_Indx2 = this.createDiv(page_uiElementsList_complexUiElementAsClass_9240_Indx2_Id);

      const page_uiElementsList_complexUiElementAsClass_9240_Indx1_uiElementsList_frameSimpleUiElementAsInterface_07b9_Indx1 = this.createFrame(
        {
          dataTestId: page_uiElementsList_complexUiElementAsClass_9240_uiElementsList_frameSimpleUiElementAsInterface_9240_DataTestId, // dataTestId,
          dataText: page_uiElementsList_complexUiElementAsClass_9240_Indx1_uiElementsList_frameSimpleUiElementAsInterface_07b9_Indx1_DataText // dataText
        }
      );

      const page_uiElementsList_complexUiElementAsClass_9240_Indx1_uiElementsList_frameSimpleUiElementAsInterface_07b9_Indx2 = this.createFrame(
        {
          dataTestId: page_uiElementsList_complexUiElementAsClass_9240_uiElementsList_frameSimpleUiElementAsInterface_9240_DataTestId, // dataTestId,
          dataText: page_uiElementsList_complexUiElementAsClass_9240_Indx1_uiElementsList_frameSimpleUiElementAsInterface_07b9_Indx2_DataText // dataText
        }
      );

      const page_uiElementsList_complexUiElementAsClass_9240_Indx2_uiElementsList_frameSimpleUiElementAsInterface_07b9_Indx1 = this.createFrame(
        {
          dataTestId: page_uiElementsList_complexUiElementAsClass_9240_uiElementsList_frameSimpleUiElementAsInterface_9240_DataTestId, // dataTestId,
          dataText: page_uiElementsList_complexUiElementAsClass_9240_Indx2_uiElementsList_frameSimpleUiElementAsInterface_07b9_Indx1_DataText // dataText
        }
      );

      const page_uiElementsList_complexUiElementAsClass_9240_Indx2_uiElementsList_frameSimpleUiElementAsInterface_07b9_Indx2 = this.createFrame(
        {
          dataTestId: page_uiElementsList_complexUiElementAsClass_9240_uiElementsList_frameSimpleUiElementAsInterface_9240_DataTestId, // dataTestId,
          dataText: page_uiElementsList_complexUiElementAsClass_9240_Indx2_uiElementsList_frameSimpleUiElementAsInterface_07b9_Indx2_DataText // dataText
        }
      );

      uiElementsList_complexUiElementAsClass_9240_Indx1.appendChild(page_uiElementsList_complexUiElementAsClass_9240_Indx1_uiElementsList_frameSimpleUiElementAsInterface_07b9_Indx1);
      uiElementsList_complexUiElementAsClass_9240_Indx1.appendChild(page_uiElementsList_complexUiElementAsClass_9240_Indx1_uiElementsList_frameSimpleUiElementAsInterface_07b9_Indx2);
      uiElementsList_complexUiElementAsClass_9240_Indx2.appendChild(page_uiElementsList_complexUiElementAsClass_9240_Indx2_uiElementsList_frameSimpleUiElementAsInterface_07b9_Indx1);
      uiElementsList_complexUiElementAsClass_9240_Indx2.appendChild(page_uiElementsList_complexUiElementAsClass_9240_Indx2_uiElementsList_frameSimpleUiElementAsInterface_07b9_Indx2);

      cell.appendChild(uiElementsList_complexUiElementAsClass_9240_Indx1);
      cell.appendChild(uiElementsList_complexUiElementAsClass_9240_Indx2);
    }
  }

  add_Page_UiElementsListOfComplexUiElementsAsClass_68b1_FrameComplexUiElementAsClass_68b1_FrameSimpleUiElementAsInterface_68b1(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfComplexUiElementsAsClass-frameComplexUiElementAsClass-frameSimpleUiElementAsInterface");

    if (cell) {
      const guid = "68b1";
      const page_uiElementsList_complexUiElementAsClass_68b1_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid, 1);
      const page_uiElementsList_complexUiElementAsClass_68b1_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid, 2);


      const page_uiElementsList_complexUiElementAsClass_68b1_frameComplexUiElementAsClass_68b1_DataTestId
        = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithoutIndex(guid) + Const.hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid);

      const page_uiElementsList_complexUiElementAsClass_68b1_frameComplexUiElementAsClass_68b1_frameSimpleUiElementAsInterface_68b1_DataTestId =
        page_uiElementsList_complexUiElementAsClass_68b1_frameComplexUiElementAsClass_68b1_DataTestId + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid);

      const page_uiElementsList_complexUiElementAsClass_68b1_Indx1_frameComplexUiElementAsClass_68b1_frameSimpleUiElementAsInterface_68b1_DataText = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid, 1) + Const.hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid) + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid);
      const page_uiElementsList_complexUiElementAsClass_68b1_Indx2_frameComplexUiElementAsClass_68b1_frameSimpleUiElementAsInterface_68b1_DataText = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid, 2) + Const.hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid) + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid);

      const uiElementsList_complexUiElementAsClass_68b1_Indx1 = this.createDiv(page_uiElementsList_complexUiElementAsClass_68b1_Indx1_Id);
      const uiElementsList_complexUiElementAsClass_68b1_Indx2 = this.createDiv(page_uiElementsList_complexUiElementAsClass_68b1_Indx2_Id);

      const uiElementsList_complexUiElementAsClass_68b1_Indx1_complexUiElementAsClass_68b1_frameSimpleUiElement_68b1 = this.createFrameInFrame(
        {
          dataTestId_frame_parent: page_uiElementsList_complexUiElementAsClass_68b1_frameComplexUiElementAsClass_68b1_DataTestId,
          dataTestId_frame_child: page_uiElementsList_complexUiElementAsClass_68b1_frameComplexUiElementAsClass_68b1_frameSimpleUiElementAsInterface_68b1_DataTestId,
          dataText_frame_child: page_uiElementsList_complexUiElementAsClass_68b1_Indx1_frameComplexUiElementAsClass_68b1_frameSimpleUiElementAsInterface_68b1_DataText
        }
      );

      const uiElementsList_complexUiElementAsClass_68b1_Indx2_complexUiElementAsClass_68b1_frameSimpleUiElement_68b1 = this.createFrameInFrame(
        {
          dataTestId_frame_parent: page_uiElementsList_complexUiElementAsClass_68b1_frameComplexUiElementAsClass_68b1_DataTestId,
          dataTestId_frame_child: page_uiElementsList_complexUiElementAsClass_68b1_frameComplexUiElementAsClass_68b1_frameSimpleUiElementAsInterface_68b1_DataTestId,
          dataText_frame_child: page_uiElementsList_complexUiElementAsClass_68b1_Indx2_frameComplexUiElementAsClass_68b1_frameSimpleUiElementAsInterface_68b1_DataText
        }
      );

      uiElementsList_complexUiElementAsClass_68b1_Indx1.appendChild(uiElementsList_complexUiElementAsClass_68b1_Indx1_complexUiElementAsClass_68b1_frameSimpleUiElement_68b1);
      uiElementsList_complexUiElementAsClass_68b1_Indx2.appendChild(uiElementsList_complexUiElementAsClass_68b1_Indx2_complexUiElementAsClass_68b1_frameSimpleUiElement_68b1);

      cell.appendChild(uiElementsList_complexUiElementAsClass_68b1_Indx1);
      cell.appendChild(uiElementsList_complexUiElementAsClass_68b1_Indx2);
    }
  }

  add_Page_UiElementsListOfComplexUiElementsAsClass_52fa_ShadowRootHostSimpleUiElementAsInterface_52fa(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfComplexUiElementsAsClass-shadowRootHostSimpleUiElementAsInterface");

    if (cell) {
      const guid = "52fa";
      const page_uiElementsList_complexUiElementAsClass_52fa_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid, 1);
      const page_uiElementsList_complexUiElementAsClass_52fa_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid, 2);

      const page_uiElementsList_complexUiElementAsClass_52fa_shadowRootHostSimpleUiElementAsInterface_52fa_DataTestId = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithoutIndex(guid) + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid);
      const page_uiElementsList_complexUiElementAsClass_52fa_Indx1_shadowRootHostSimpleUiElementAsInterface_52fa_DataText = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid, 1) + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid);
      const page_uiElementsList_complexUiElementAsClass_52fa_Indx2_shadowRootHostSimpleUiElementAsInterface_52fa_DataText = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid, 2) + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid);

      const uiElementsList_complexUiElementAsClass_52fa_Indx1 = this.createDiv(page_uiElementsList_complexUiElementAsClass_52fa_Indx1_Id);
      const uiElementsList_complexUiElementAsClass_52fa_Indx2 = this.createDiv(page_uiElementsList_complexUiElementAsClass_52fa_Indx2_Id);

      const uiElementsList_complexUiElementAsClass_52fa_Indx1_shadowRootHostSimpleUiElement_52fa = this.createShadowRootHost(
        {
          dataTestId: page_uiElementsList_complexUiElementAsClass_52fa_shadowRootHostSimpleUiElementAsInterface_52fa_DataTestId, // dataTestId,
          dataText: page_uiElementsList_complexUiElementAsClass_52fa_Indx1_shadowRootHostSimpleUiElementAsInterface_52fa_DataText // dataText
        }
      );

      const uiElementsList_complexUiElementAsClass_52fa_Indx2_shadowRootHostSimpleUiElement_52fa = this.createShadowRootHost(
        {
          dataTestId: page_uiElementsList_complexUiElementAsClass_52fa_shadowRootHostSimpleUiElementAsInterface_52fa_DataTestId, // dataTestId,
          dataText: page_uiElementsList_complexUiElementAsClass_52fa_Indx2_shadowRootHostSimpleUiElementAsInterface_52fa_DataText // dataText
        }
      );

      uiElementsList_complexUiElementAsClass_52fa_Indx1.appendChild(uiElementsList_complexUiElementAsClass_52fa_Indx1_shadowRootHostSimpleUiElement_52fa);
      uiElementsList_complexUiElementAsClass_52fa_Indx2.appendChild(uiElementsList_complexUiElementAsClass_52fa_Indx2_shadowRootHostSimpleUiElement_52fa);

      cell.appendChild(uiElementsList_complexUiElementAsClass_52fa_Indx1);
      cell.appendChild(uiElementsList_complexUiElementAsClass_52fa_Indx2);
    }
  }

  add_Page_UiElementsListOfComplexUiElementsAsClass_d413_UiElementsListOfShadowRootHostSimpleUiElementsAsInterface_a018(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfComplexUiElementsAsClass-uiElementsListOfShadowRootHostSimpleUiElementsAsInterface");

    if (cell) {
      const guid_d413 = "d413";
      const guid_a018 = "a018";
      const page_uiElementsList_complexUiElementAsClass_d413_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_d413, 1);
      const page_uiElementsList_complexUiElementAsClass_d413_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_d413, 2);

      const page_uiElementsList_complexUiElementAsClass_d413_uiElementsList_shadowRootHostSimpleUiElementAsInterface_d413_DataTestId
        = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithoutIndex(guid_d413) + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithoutIndex(guid_a018);


      const page_uiElementsList_complexUiElementAsClass_d413_Indx1_uiElementsList_shadowRootHostSimpleUiElementAsInterface_a018_Indx1_DataText
        = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_d413, 1) + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid_a018, 1);

      const page_uiElementsList_complexUiElementAsClass_d413_Indx1_uiElementsList_shadowRootHostSimpleUiElementAsInterface_a018_Indx2_DataText
        = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_d413, 1) + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid_a018, 2);


      const page_uiElementsList_complexUiElementAsClass_d413_Indx2_uiElementsList_shadowRootHostSimpleUiElementAsInterface_a018_Indx1_DataText
        = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_d413, 2) + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid_a018, 1);

      const page_uiElementsList_complexUiElementAsClass_d413_Indx2_uiElementsList_shadowRootHostSimpleUiElementAsInterface_a018_Indx2_DataText
        = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_d413, 2) + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid_a018, 2);

      const uiElementsList_complexUiElementAsClass_d413_Indx1 = this.createDiv(page_uiElementsList_complexUiElementAsClass_d413_Indx1_Id);
      const uiElementsList_complexUiElementAsClass_d413_Indx2 = this.createDiv(page_uiElementsList_complexUiElementAsClass_d413_Indx2_Id);

      const page_uiElementsList_complexUiElementAsClass_d413_Indx1_uiElementsList_shadowRootHostSimpleUiElementAsInterface_a018_Indx1 = this.createShadowRootHost(
        {
          dataTestId: page_uiElementsList_complexUiElementAsClass_d413_uiElementsList_shadowRootHostSimpleUiElementAsInterface_d413_DataTestId, // dataTestId,
          dataText: page_uiElementsList_complexUiElementAsClass_d413_Indx1_uiElementsList_shadowRootHostSimpleUiElementAsInterface_a018_Indx1_DataText // dataText
        }
      );

      const page_uiElementsList_complexUiElementAsClass_d413_Indx1_uiElementsList_shadowRootHostSimpleUiElementAsInterface_a018_Indx2 = this.createShadowRootHost(
        {
          dataTestId: page_uiElementsList_complexUiElementAsClass_d413_uiElementsList_shadowRootHostSimpleUiElementAsInterface_d413_DataTestId, // dataTestId,
          dataText: page_uiElementsList_complexUiElementAsClass_d413_Indx1_uiElementsList_shadowRootHostSimpleUiElementAsInterface_a018_Indx2_DataText // dataText
        }
      );

      const page_uiElementsList_complexUiElementAsClass_d413_Indx2_uiElementsList_shadowRootHostSimpleUiElementAsInterface_a018_Indx1 = this.createShadowRootHost(
        {
          dataTestId: page_uiElementsList_complexUiElementAsClass_d413_uiElementsList_shadowRootHostSimpleUiElementAsInterface_d413_DataTestId, // dataTestId,
          dataText: page_uiElementsList_complexUiElementAsClass_d413_Indx2_uiElementsList_shadowRootHostSimpleUiElementAsInterface_a018_Indx1_DataText // dataText
        }
      );

      const page_uiElementsList_complexUiElementAsClass_d413_Indx2_uiElementsList_shadowRootHostSimpleUiElementAsInterface_a018_Indx2 = this.createShadowRootHost(
        {
          dataTestId: page_uiElementsList_complexUiElementAsClass_d413_uiElementsList_shadowRootHostSimpleUiElementAsInterface_d413_DataTestId, // dataTestId,
          dataText: page_uiElementsList_complexUiElementAsClass_d413_Indx2_uiElementsList_shadowRootHostSimpleUiElementAsInterface_a018_Indx2_DataText // dataText
        }
      );

      uiElementsList_complexUiElementAsClass_d413_Indx1.appendChild(page_uiElementsList_complexUiElementAsClass_d413_Indx1_uiElementsList_shadowRootHostSimpleUiElementAsInterface_a018_Indx1);
      uiElementsList_complexUiElementAsClass_d413_Indx1.appendChild(page_uiElementsList_complexUiElementAsClass_d413_Indx1_uiElementsList_shadowRootHostSimpleUiElementAsInterface_a018_Indx2);
      uiElementsList_complexUiElementAsClass_d413_Indx2.appendChild(page_uiElementsList_complexUiElementAsClass_d413_Indx2_uiElementsList_shadowRootHostSimpleUiElementAsInterface_a018_Indx1);
      uiElementsList_complexUiElementAsClass_d413_Indx2.appendChild(page_uiElementsList_complexUiElementAsClass_d413_Indx2_uiElementsList_shadowRootHostSimpleUiElementAsInterface_a018_Indx2);

      cell.appendChild(uiElementsList_complexUiElementAsClass_d413_Indx1);
      cell.appendChild(uiElementsList_complexUiElementAsClass_d413_Indx2);
    }
  }

  add_Page_UiElementsListOfComplexUiElementsAsClass_49e5_ShadowRootHostComplexUiElementAsClass_49e5_ShadowRootHostSimpleUiElementAsInterface_49e5(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfComplexUiElementsAsClass-shadowRootHostComplexUiElementAsClass-shadowRootHostSimpleUiElementAsInterface");

    if (cell) {
      const guid = "49e5";
      const page_uiElementsList_complexUiElementAsClass_49e5_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid, 1);
      const page_uiElementsList_complexUiElementAsClass_49e5_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid, 2);


      const page_uiElementsList_complexUiElementAsClass_49e5_shadowRootHostComplexUiElementAsClass_49e5_DataTestId
        = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithoutIndex(guid) + Const.hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid);

      const page_uiElementsList_complexUiElementAsClass_49e5_shadowRootHostComplexUiElementAsClass_49e5_shadowRootHostSimpleUiElementAsInterface_49e5_DataTestId =
        page_uiElementsList_complexUiElementAsClass_49e5_shadowRootHostComplexUiElementAsClass_49e5_DataTestId + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid);

      const page_uiElementsList_complexUiElementAsClass_49e5_Indx1_shadowRootHostComplexUiElementAsClass_49e5_shadowRootHostSimpleUiElementAsInterface_49e5_DataText = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid, 1) + Const.hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid) + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid);
      const page_uiElementsList_complexUiElementAsClass_49e5_Indx2_shadowRootHostComplexUiElementAsClass_49e5_shadowRootHostSimpleUiElementAsInterface_49e5_DataText = Const.page_hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid, 2) + Const.hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid) + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid);

      const uiElementsList_complexUiElementAsClass_49e5_Indx1 = this.createDiv(page_uiElementsList_complexUiElementAsClass_49e5_Indx1_Id);
      const uiElementsList_complexUiElementAsClass_49e5_Indx2 = this.createDiv(page_uiElementsList_complexUiElementAsClass_49e5_Indx2_Id);

      const uiElementsList_complexUiElementAsClass_49e5_Indx1_complexUiElementAsClass_49e5_shadowRootHostSimpleUiElement_49e5 = this.createShadowRootHostInShadowRootHost(
        {
          dataTestId_shadowRootHost_parent: page_uiElementsList_complexUiElementAsClass_49e5_shadowRootHostComplexUiElementAsClass_49e5_DataTestId,
          dataTestId_shadowRootHost_child: page_uiElementsList_complexUiElementAsClass_49e5_shadowRootHostComplexUiElementAsClass_49e5_shadowRootHostSimpleUiElementAsInterface_49e5_DataTestId,
          dataText_shadowRootHost_child: page_uiElementsList_complexUiElementAsClass_49e5_Indx1_shadowRootHostComplexUiElementAsClass_49e5_shadowRootHostSimpleUiElementAsInterface_49e5_DataText
        }
      );

      const uiElementsList_complexUiElementAsClass_49e5_Indx2_complexUiElementAsClass_49e5_shadowRootHostSimpleUiElement_49e5 = this.createShadowRootHostInShadowRootHost(
        {
          dataTestId_shadowRootHost_parent: page_uiElementsList_complexUiElementAsClass_49e5_shadowRootHostComplexUiElementAsClass_49e5_DataTestId,
          dataTestId_shadowRootHost_child: page_uiElementsList_complexUiElementAsClass_49e5_shadowRootHostComplexUiElementAsClass_49e5_shadowRootHostSimpleUiElementAsInterface_49e5_DataTestId,
          dataText_shadowRootHost_child: page_uiElementsList_complexUiElementAsClass_49e5_Indx2_shadowRootHostComplexUiElementAsClass_49e5_shadowRootHostSimpleUiElementAsInterface_49e5_DataText
        }
      );

      uiElementsList_complexUiElementAsClass_49e5_Indx1.appendChild(uiElementsList_complexUiElementAsClass_49e5_Indx1_complexUiElementAsClass_49e5_shadowRootHostSimpleUiElement_49e5);
      uiElementsList_complexUiElementAsClass_49e5_Indx2.appendChild(uiElementsList_complexUiElementAsClass_49e5_Indx2_complexUiElementAsClass_49e5_shadowRootHostSimpleUiElement_49e5);

      cell.appendChild(uiElementsList_complexUiElementAsClass_49e5_Indx1);
      cell.appendChild(uiElementsList_complexUiElementAsClass_49e5_Indx2);
    }
  }



}
