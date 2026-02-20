import { Component, ViewEncapsulation, AfterViewInit, Renderer2 } from '@angular/core';
import { Const } from '../Const';
import { _getShadowRoot } from '@angular/cdk/platform';
import { PgTaQaTestPageSearchBaseComponent } from '../pg-ta-qa-test-page-search-base/pg-ta-qa-test-page-search-base';

@Component({
  selector: 'app-pg-ta-qa-test-page-search-rel-to-l-of-srh-complex-uielements',
  templateUrl: './pg-ta-qa-test-page-search-rel-to-l-of-srh-complex-uielements.component.html',
  styleUrls: ['./pg-ta-qa-test-page-search-rel-to-l-of-srh-complex-uielements.component.css'],
})

export class PgTaQaTestPageSearchRelativeToListOfShadowRootHostComplexUiElementsComponent extends PgTaQaTestPageSearchBaseComponent implements AfterViewInit {
  constructor(protected renderer: Renderer2) {
    super(renderer); // Call the base class constructor
  }

  Page_UiElementsList_Of_ShadowRootHost_Complex_UiElements_As_Class_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_ShadowRootHost_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.Simple_UiElement_As_Interface;
  Page_UiElementsList_Of_ShadowRootHost_Complex_UiElements_As_Class_Complex_UiElement_As_Class_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_ShadowRootHost_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.Complex_UiElement_As_Class;
  Page_UiElementsList_Of_ShadowRootHost_Complex_UiElements_As_Class_UiElementsList_Of_Simple_UiElements_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_ShadowRootHost_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_Simple_UiElements_As_Interface;
  Page_UiElementsList_Of_ShadowRootHost_Complex_UiElements_As_Class_UiElementsList_Of_Complex_UiElements_As_Class_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_ShadowRootHost_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_Complex_UiElements_As_Class;
  Page_UiElementsList_Of_ShadowRootHost_Complex_UiElements_As_Class_Frame_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_ShadowRootHost_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.Frame_Simple_UiElement_As_Interface;
  Page_UiElementsList_Of_ShadowRootHost_Complex_UiElements_As_Class_UiElementsList_Of_Frame_Simple_UiElements_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_ShadowRootHost_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_Frame_Simple_UiElements_As_Interface;
  Page_UiElementsList_Of_ShadowRootHost_Complex_UiElements_As_Class_Frame_Complex_UiElement_As_Class_Frame_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_ShadowRootHost_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.Frame_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.Frame_Simple_UiElement_As_Interface;
  Page_UiElementsList_Of_ShadowRootHost_Complex_UiElements_As_Class_ShadowRootHost_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_ShadowRootHost_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Simple_UiElement_As_Interface;
  Page_UiElementsList_Of_ShadowRootHost_Complex_UiElements_As_Class_UiElementsList_Of_ShadowRootHost_Simple_UiElements_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_ShadowRootHost_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.UiElementsList_Of_ShadowRootHost_Simple_UiElements_As_Interface;
  Page_UiElementsList_Of_ShadowRootHost_Complex_UiElements_As_Class_ShadowRootHost_Complex_UiElement_As_Class_ShadowRootHost_Simple_UiElement_As_Interface_Header: string = Const.Page_hyphenRightArrow + Const.UiElementsList_Of_ShadowRootHost_Complex_UiElements_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Complex_UiElement_As_Class + Const.hyphenRightArrow + Const.ShadowRootHost_Simple_UiElement_As_Interface;


  ngAfterViewInit(): void {
    this.add_Page_UiElementsListOfShadowRootHostComplexUiElementsAsClass_bbe0_SimpleUiElementAsInterface_bbe0();
    this.add_Page_UiElementsListOfShadowRootHostComplexUiElementsAsClass_46e3_ComplexUiElementAsClass_a41c();
    this.add_Page_UiElementsListOfShadowRootHostComplexUiElementsAsClass_a368_UiElementsListOfSimpleUiElementsAsInterface_a1a9();
    this.add_Page_UiElementsListOfShadowRootHostComplexUiElementsAsClass_c417_UiElementsListOfComplexUiElementsAsClass_2b8c();
    this.add_Page_UiElementsListOfShadowRootHostComplexUiElementsAsClass_1e08_FrameSimpleUiElementAsInterface_1e08();
    this.add_Page_UiElementsListOfShadowRootHostComplexUiElementsAsClass_a939_UiElementsListOfFrameSimpleUiElementsAsInterface_4bf9();
    this.add_Page_UiElementsListOfShadowRootHostComplexUiElementsAsClass_a6e8_FrameComplexUiElementAsClass_53dd_FrameSimpleUiElementAsInterface_53dd();
    this.add_Page_UiElementsListOfShadowRootHostComplexUiElementsAsClass_9efe_ShadowRootHostSimpleUiElementAsInterface_9efe();
    this.add_Page_UiElementsListOfShadowRootHostComplexUiElementsAsClass_2377_UiElementsListOfShadowRootHostSimpleUiElementsAsInterface_cc40();
    this.add_Page_UiElementsListOfShadowRootHostComplexUiElementsAsClass_378f_ShadowRootHostComplexUiElementAsClass_eea5_ShadowRootHostSimpleUiElementAsInterface_eea5();
  }

  add_Page_UiElementsListOfShadowRootHostComplexUiElementsAsClass_bbe0_SimpleUiElementAsInterface_bbe0(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfShadowRootHostComplexUiElementsAsClass-simpleUiElementAsInterface");

    if (cell) {
      const guid = "bbe0";
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_bbe0_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid, 1);
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_bbe0_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid, 2);

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_bbe0_simpleUiElementAsInterface_bbe0_Name = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithoutIndex(guid) + Const.hyphenRightArrow + this.getSimpleUiElementAsInterfaceWithId(guid);

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_bbe0_Indx1_simpleUiElementAsInterface_bbe0_Text = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid, 1) + Const.hyphenRightArrow + this.getSimpleUiElementAsInterfaceWithId(guid);
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_bbe0_Indx2_simpleUiElementAsInterface_bbe0_Text = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid, 2) + Const.hyphenRightArrow + this.getSimpleUiElementAsInterfaceWithId(guid);

      const uiElementsList_shadowRootHostComplexUiElementAsClass_bbe0_Indx1_simpleUiElement_bbe0 = this.createButtonWithName(page_uiElementsList_shadowRootHostComplexUiElementAsClass_bbe0_simpleUiElementAsInterface_bbe0_Name, page_uiElementsList_shadowRootHostComplexUiElementAsClass_bbe0_Indx1_simpleUiElementAsInterface_bbe0_Text);
      const uiElementsList_shadowRootHostComplexUiElementAsClass_bbe0_Indx2_simpleUiElement_bbe0 = this.createButtonWithName(page_uiElementsList_shadowRootHostComplexUiElementAsClass_bbe0_simpleUiElementAsInterface_bbe0_Name, page_uiElementsList_shadowRootHostComplexUiElementAsClass_bbe0_Indx2_simpleUiElementAsInterface_bbe0_Text);

      const uiElementsList_shadowRootHostComplexUiElementAsClass_bbe0_Indx1 = this.createShadowRootHost({ id: page_uiElementsList_shadowRootHostComplexUiElementAsClass_bbe0_Indx1_Id, elementsArray: [uiElementsList_shadowRootHostComplexUiElementAsClass_bbe0_Indx1_simpleUiElement_bbe0] });
      const uiElementsList_shadowRootHostComplexUiElementAsClass_bbe0_Indx2 = this.createShadowRootHost({ id: page_uiElementsList_shadowRootHostComplexUiElementAsClass_bbe0_Indx2_Id, elementsArray: [uiElementsList_shadowRootHostComplexUiElementAsClass_bbe0_Indx2_simpleUiElement_bbe0] });

      cell.appendChild(uiElementsList_shadowRootHostComplexUiElementAsClass_bbe0_Indx1);
      cell.appendChild(uiElementsList_shadowRootHostComplexUiElementAsClass_bbe0_Indx2);
    }
  }


  add_Page_UiElementsListOfShadowRootHostComplexUiElementsAsClass_46e3_ComplexUiElementAsClass_a41c(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfShadowRootHostComplexUiElementsAsClass-complexUiElementAsClass");

    if (cell) {
      const guid_46e3 = "46e3";
      const guid_a41c = "a41c";
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_46e3_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_46e3, 1);
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_46e3_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_46e3, 2);

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_46e3_complexUiElementAsClass_a41c_DataTestId = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithoutIndex(guid_46e3) + Const.hyphenRightArrow + this.getComplexUiElementAsClassWithId(guid_a41c);

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_46e3_Indx1_complexUiElementAsClass_a41c_Text = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_46e3, 1) + Const.hyphenRightArrow + this.getComplexUiElementAsClassWithId(guid_a41c);
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_46e3_Indx2_complexUiElementAsClass_a41c_Text = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_46e3, 2) + Const.hyphenRightArrow + this.getComplexUiElementAsClassWithId(guid_a41c);

      const uiElementsList_shadowRootHostComplexUiElementAsClass_46e3_Indx1_complexUiElement_46e3 = this.createDivWithDataTestIdWithText(page_uiElementsList_shadowRootHostComplexUiElementAsClass_46e3_complexUiElementAsClass_a41c_DataTestId, page_uiElementsList_shadowRootHostComplexUiElementAsClass_46e3_Indx1_complexUiElementAsClass_a41c_Text);
      const uiElementsList_shadowRootHostComplexUiElementAsClass_46e3_Indx2_complexUiElement_46e3 = this.createDivWithDataTestIdWithText(page_uiElementsList_shadowRootHostComplexUiElementAsClass_46e3_complexUiElementAsClass_a41c_DataTestId, page_uiElementsList_shadowRootHostComplexUiElementAsClass_46e3_Indx2_complexUiElementAsClass_a41c_Text);


      const uiElementsList_shadowRootHostComplexUiElementAsClass_46e3_Indx1 =
        this.createShadowRootHost({ id: page_uiElementsList_shadowRootHostComplexUiElementAsClass_46e3_Indx1_Id, elementsArray: [uiElementsList_shadowRootHostComplexUiElementAsClass_46e3_Indx1_complexUiElement_46e3] });
      const uiElementsList_shadowRootHostComplexUiElementAsClass_46e3_Indx2 =
        this.createShadowRootHost({ id: page_uiElementsList_shadowRootHostComplexUiElementAsClass_46e3_Indx2_Id, elementsArray: [uiElementsList_shadowRootHostComplexUiElementAsClass_46e3_Indx2_complexUiElement_46e3] });

      cell.appendChild(uiElementsList_shadowRootHostComplexUiElementAsClass_46e3_Indx1);
      cell.appendChild(uiElementsList_shadowRootHostComplexUiElementAsClass_46e3_Indx2);
    }
  }

  add_Page_UiElementsListOfShadowRootHostComplexUiElementsAsClass_a368_UiElementsListOfSimpleUiElementsAsInterface_a1a9(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfShadowRootHostComplexUiElementsAsClass-uiElementsListOfSimpleUiElementsAsInterface");

    if (cell) {
      const guid_a368 = "a368";
      const guid_a1a9 = "a1a9";
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_a368_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_a368, 1);
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_a368_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_a368, 2);

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_a368_simpleUiElementAsInterface_a1a9_Name = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithoutIndex(guid_a368) + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithIdWithoutIndex(guid_a1a9);

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_a368_Indx1_simpleUiElementAsInterface_a1a9_Indx1_Text = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_a368, 1) + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithId(guid_a1a9, 1);
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_a368_Indx1_simpleUiElementAsInterface_a1a9_Indx2_Text = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_a368, 1) + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithId(guid_a1a9, 2);
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_a368_Indx2_simpleUiElementAsInterface_a1a9_Indx1_Text = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_a368, 2) + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithId(guid_a1a9, 1);
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_a368_Indx2_simpleUiElementAsInterface_a1a9_Indx2_Text = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_a368, 2) + Const.hyphenRightArrow + this.getUiElementsListSimpleUiElementAsInterfaceWithId(guid_a1a9, 2);

      const uiElementsList_shadowRootHostComplexUiElementAsClass_a368_Indx1_simpleUiElementAsInterface_a1a9_Indx1 = this.createButtonWithName(page_uiElementsList_shadowRootHostComplexUiElementAsClass_a368_simpleUiElementAsInterface_a1a9_Name, page_uiElementsList_shadowRootHostComplexUiElementAsClass_a368_Indx1_simpleUiElementAsInterface_a1a9_Indx1_Text);
      const uiElementsList_shadowRootHostComplexUiElementAsClass_a368_Indx1_simpleUiElementAsInterface_a1a9_Indx2 = this.createButtonWithName(page_uiElementsList_shadowRootHostComplexUiElementAsClass_a368_simpleUiElementAsInterface_a1a9_Name, page_uiElementsList_shadowRootHostComplexUiElementAsClass_a368_Indx1_simpleUiElementAsInterface_a1a9_Indx2_Text);
      const uiElementsList_shadowRootHostComplexUiElementAsClass_a368_Indx2_simpleUiElementAsInterface_a1a9_Indx1 = this.createButtonWithName(page_uiElementsList_shadowRootHostComplexUiElementAsClass_a368_simpleUiElementAsInterface_a1a9_Name, page_uiElementsList_shadowRootHostComplexUiElementAsClass_a368_Indx2_simpleUiElementAsInterface_a1a9_Indx1_Text);
      const uiElementsList_shadowRootHostComplexUiElementAsClass_a368_Indx2_simpleUiElementAsInterface_a1a9_Indx2 = this.createButtonWithName(page_uiElementsList_shadowRootHostComplexUiElementAsClass_a368_simpleUiElementAsInterface_a1a9_Name, page_uiElementsList_shadowRootHostComplexUiElementAsClass_a368_Indx2_simpleUiElementAsInterface_a1a9_Indx2_Text);

      const uiElementsList_shadowRootHostComplexUiElementAsClass_a368_Indx1 =
        this.createShadowRootHost({ id: page_uiElementsList_shadowRootHostComplexUiElementAsClass_a368_Indx1_Id, elementsArray: [uiElementsList_shadowRootHostComplexUiElementAsClass_a368_Indx1_simpleUiElementAsInterface_a1a9_Indx1, uiElementsList_shadowRootHostComplexUiElementAsClass_a368_Indx1_simpleUiElementAsInterface_a1a9_Indx2] });
      const uiElementsList_shadowRootHostComplexUiElementAsClass_a368_Indx2 =
        this.createShadowRootHost({ id: page_uiElementsList_shadowRootHostComplexUiElementAsClass_a368_Indx2_Id, elementsArray: [uiElementsList_shadowRootHostComplexUiElementAsClass_a368_Indx2_simpleUiElementAsInterface_a1a9_Indx1, uiElementsList_shadowRootHostComplexUiElementAsClass_a368_Indx2_simpleUiElementAsInterface_a1a9_Indx2] });

      cell.appendChild(uiElementsList_shadowRootHostComplexUiElementAsClass_a368_Indx1);
      cell.appendChild(uiElementsList_shadowRootHostComplexUiElementAsClass_a368_Indx2);
    }
  }

  add_Page_UiElementsListOfShadowRootHostComplexUiElementsAsClass_c417_UiElementsListOfComplexUiElementsAsClass_2b8c(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfShadowRootHostComplexUiElementsAsClass-uiElementsListOfComplexUiElementsAsClass");

    if (cell) {
      const guid_c417 = "c417";
      const guid_2b8c = "2b8c";
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_c417_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_c417, 1);
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_c417_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_c417, 2);

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_c417_complexUiElementAsClass_2b8c_DataTestId = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithoutIndex(guid_c417) + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithoutIndex(guid_2b8c);

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_c417_Indx1_complexUiElementAsClass_2b8c_Indx1_Text = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_c417, 1) + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_2b8c, 1);
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_c417_Indx1_complexUiElementAsClass_2b8c_Indx2_Text = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_c417, 1) + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_2b8c, 2);
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_c417_Indx2_complexUiElementAsClass_2b8c_Indx1_Text = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_c417, 2) + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_2b8c, 1);
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_c417_Indx2_complexUiElementAsClass_2b8c_Indx2_Text = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_c417, 2) + Const.hyphenRightArrow + this.getUiElementsListComplexUiElementAsClassWithId(guid_2b8c, 2);


      const uiElementsList_shadowRootHostComplexUiElementAsClass_c417_Indx1_complexUiElementAsClass_2b8c_Indx1 = this.createDivWithDataTestIdWithText(page_uiElementsList_shadowRootHostComplexUiElementAsClass_c417_complexUiElementAsClass_2b8c_DataTestId, page_uiElementsList_shadowRootHostComplexUiElementAsClass_c417_Indx1_complexUiElementAsClass_2b8c_Indx1_Text);
      const uiElementsList_shadowRootHostComplexUiElementAsClass_c417_Indx1_complexUiElementAsClass_2b8c_Indx2 = this.createDivWithDataTestIdWithText(page_uiElementsList_shadowRootHostComplexUiElementAsClass_c417_complexUiElementAsClass_2b8c_DataTestId, page_uiElementsList_shadowRootHostComplexUiElementAsClass_c417_Indx1_complexUiElementAsClass_2b8c_Indx2_Text);
      const uiElementsList_shadowRootHostComplexUiElementAsClass_c417_Indx2_complexUiElementAsClass_2b8c_Indx1 = this.createDivWithDataTestIdWithText(page_uiElementsList_shadowRootHostComplexUiElementAsClass_c417_complexUiElementAsClass_2b8c_DataTestId, page_uiElementsList_shadowRootHostComplexUiElementAsClass_c417_Indx2_complexUiElementAsClass_2b8c_Indx1_Text);
      const uiElementsList_shadowRootHostComplexUiElementAsClass_c417_Indx2_complexUiElementAsClass_2b8c_Indx2 = this.createDivWithDataTestIdWithText(page_uiElementsList_shadowRootHostComplexUiElementAsClass_c417_complexUiElementAsClass_2b8c_DataTestId, page_uiElementsList_shadowRootHostComplexUiElementAsClass_c417_Indx2_complexUiElementAsClass_2b8c_Indx2_Text);


      const uiElementsList_shadowRootHostComplexUiElementAsClass_c417_Indx1 =
        this.createShadowRootHost({ id: page_uiElementsList_shadowRootHostComplexUiElementAsClass_c417_Indx1_Id, elementsArray: [uiElementsList_shadowRootHostComplexUiElementAsClass_c417_Indx1_complexUiElementAsClass_2b8c_Indx1, uiElementsList_shadowRootHostComplexUiElementAsClass_c417_Indx1_complexUiElementAsClass_2b8c_Indx2] });
      const uiElementsList_shadowRootHostComplexUiElementAsClass_c417_Indx2 =
        this.createShadowRootHost({ id: page_uiElementsList_shadowRootHostComplexUiElementAsClass_c417_Indx2_Id, elementsArray: [uiElementsList_shadowRootHostComplexUiElementAsClass_c417_Indx2_complexUiElementAsClass_2b8c_Indx1, uiElementsList_shadowRootHostComplexUiElementAsClass_c417_Indx2_complexUiElementAsClass_2b8c_Indx2] });


      cell.appendChild(uiElementsList_shadowRootHostComplexUiElementAsClass_c417_Indx1);
      cell.appendChild(uiElementsList_shadowRootHostComplexUiElementAsClass_c417_Indx2);
    }
  }

  add_Page_UiElementsListOfShadowRootHostComplexUiElementsAsClass_1e08_FrameSimpleUiElementAsInterface_1e08(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfShadowRootHostComplexUiElementsAsClass-frameSimpleUiElementAsInterface");

    if (cell) {
      const guid = "1e08";
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_1e08_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid, 1);
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_1e08_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid, 2);

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_1e08_frameSimpleUiElementAsInterface_1e08_DataTestId = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithoutIndex(guid) + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid);
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_1e08_Indx1_frameSimpleUiElementAsInterface_1e08_DataText = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid, 1) + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid);
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_1e08_Indx2_frameSimpleUiElementAsInterface_1e08_DataText = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid, 2) + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid);

      const uiElementsList_shadowRootHostComplexUiElementAsClass_1e08_Indx1_frameSimpleUiElement_1e08 = this.createFrame(
        {
          dataTestId: page_uiElementsList_shadowRootHostComplexUiElementAsClass_1e08_frameSimpleUiElementAsInterface_1e08_DataTestId, // dataTestId,
          dataText: page_uiElementsList_shadowRootHostComplexUiElementAsClass_1e08_Indx1_frameSimpleUiElementAsInterface_1e08_DataText // dataText
        }
      );

      const uiElementsList_shadowRootHostComplexUiElementAsClass_1e08_Indx2_frameSimpleUiElement_1e08 = this.createFrame(
        {
          dataTestId: page_uiElementsList_shadowRootHostComplexUiElementAsClass_1e08_frameSimpleUiElementAsInterface_1e08_DataTestId, // dataTestId,
          dataText: page_uiElementsList_shadowRootHostComplexUiElementAsClass_1e08_Indx2_frameSimpleUiElementAsInterface_1e08_DataText // dataText
        }
      );

      const uiElementsList_shadowRootHostComplexUiElementAsClass_1e08_Indx1 =
        this.createShadowRootHost({ id: page_uiElementsList_shadowRootHostComplexUiElementAsClass_1e08_Indx1_Id, elementsArray: [uiElementsList_shadowRootHostComplexUiElementAsClass_1e08_Indx1_frameSimpleUiElement_1e08] });
      const uiElementsList_shadowRootHostComplexUiElementAsClass_1e08_Indx2 =
        this.createShadowRootHost({ id: page_uiElementsList_shadowRootHostComplexUiElementAsClass_1e08_Indx2_Id, elementsArray: [uiElementsList_shadowRootHostComplexUiElementAsClass_1e08_Indx2_frameSimpleUiElement_1e08] });

      cell.appendChild(uiElementsList_shadowRootHostComplexUiElementAsClass_1e08_Indx1);
      cell.appendChild(uiElementsList_shadowRootHostComplexUiElementAsClass_1e08_Indx2);
    }
  }

  add_Page_UiElementsListOfShadowRootHostComplexUiElementsAsClass_a939_UiElementsListOfFrameSimpleUiElementsAsInterface_4bf9(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfShadowRootHostComplexUiElementsAsClass-uiElementsListOfFrameSimpleUiElementsAsInterface");

    if (cell) {
      const guid_a939 = "a939";
      const guid_4bf9 = "4bf9";
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_a939, 1);
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_a939, 2);

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_uiElementsList_frameSimpleUiElementAsInterface_a939_DataTestId
        = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithoutIndex(guid_a939) + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithoutIndex(guid_4bf9);


      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_Indx1_uiElementsList_frameSimpleUiElementAsInterface_4bf9_Indx1_DataText
        = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_a939, 1) + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid_4bf9, 1);

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_Indx1_uiElementsList_frameSimpleUiElementAsInterface_4bf9_Indx2_DataText
        = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_a939, 1) + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid_4bf9, 2);


      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_Indx2_uiElementsList_frameSimpleUiElementAsInterface_4bf9_Indx1_DataText
        = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_a939, 2) + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid_4bf9, 1);

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_Indx2_uiElementsList_frameSimpleUiElementAsInterface_4bf9_Indx2_DataText
        = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_a939, 2) + Const.hyphenRightArrow + this.getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid_4bf9, 2);

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_Indx1_uiElementsList_frameSimpleUiElementAsInterface_4bf9_Indx1 = this.createFrame(
        {
          dataTestId: page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_uiElementsList_frameSimpleUiElementAsInterface_a939_DataTestId, // dataTestId,
          dataText: page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_Indx1_uiElementsList_frameSimpleUiElementAsInterface_4bf9_Indx1_DataText // dataText
        }
      );

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_Indx1_uiElementsList_frameSimpleUiElementAsInterface_4bf9_Indx2 = this.createFrame(
        {
          dataTestId: page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_uiElementsList_frameSimpleUiElementAsInterface_a939_DataTestId, // dataTestId,
          dataText: page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_Indx1_uiElementsList_frameSimpleUiElementAsInterface_4bf9_Indx2_DataText // dataText
        }
      );

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_Indx2_uiElementsList_frameSimpleUiElementAsInterface_4bf9_Indx1 = this.createFrame(
        {
          dataTestId: page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_uiElementsList_frameSimpleUiElementAsInterface_a939_DataTestId, // dataTestId,
          dataText: page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_Indx2_uiElementsList_frameSimpleUiElementAsInterface_4bf9_Indx1_DataText // dataText
        }
      );

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_Indx2_uiElementsList_frameSimpleUiElementAsInterface_4bf9_Indx2 = this.createFrame(
        {
          dataTestId: page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_uiElementsList_frameSimpleUiElementAsInterface_a939_DataTestId, // dataTestId,
          dataText: page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_Indx2_uiElementsList_frameSimpleUiElementAsInterface_4bf9_Indx2_DataText // dataText
        }
      );


      const uiElementsList_shadowRootHostComplexUiElementAsClass_a939_Indx1 =
        this.createShadowRootHost({
          id: page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_Indx1_Id,
          elementsArray: [page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_Indx1_uiElementsList_frameSimpleUiElementAsInterface_4bf9_Indx1, page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_Indx1_uiElementsList_frameSimpleUiElementAsInterface_4bf9_Indx2]
        });

      const uiElementsList_shadowRootHostComplexUiElementAsClass_a939_Indx2 = this.createShadowRootHost({
        id: page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_Indx2_Id,
        elementsArray: [page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_Indx2_uiElementsList_frameSimpleUiElementAsInterface_4bf9_Indx1, page_uiElementsList_shadowRootHostComplexUiElementAsClass_a939_Indx2_uiElementsList_frameSimpleUiElementAsInterface_4bf9_Indx2]
      });

      cell.appendChild(uiElementsList_shadowRootHostComplexUiElementAsClass_a939_Indx1);
      cell.appendChild(uiElementsList_shadowRootHostComplexUiElementAsClass_a939_Indx2);
    }
  }

  add_Page_UiElementsListOfShadowRootHostComplexUiElementsAsClass_a6e8_FrameComplexUiElementAsClass_53dd_FrameSimpleUiElementAsInterface_53dd(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfShadowRootHostComplexUiElementsAsClass-frameComplexUiElementAsClass-frameSimpleUiElementAsInterface");

    if (cell) {
      const guid_a6e8 = "a6e8";
      const guid_53dd = "53dd";

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_a6e8_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_a6e8, 1);
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_a6e8_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_a6e8, 2);

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_a6e8_frameComplexUiElementAsClass_53dd_DataTestId
        = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithoutIndex(guid_a6e8) + Const.hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid_53dd);

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_a6e8_frameComplexUiElementAsClass_53dd_frameSimpleUiElementAsInterface_53dd_DataTestId =
        page_uiElementsList_shadowRootHostComplexUiElementAsClass_a6e8_frameComplexUiElementAsClass_53dd_DataTestId + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid_53dd);

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_a6e8_Indx1_frameComplexUiElementAsClass_53dd_frameSimpleUiElementAsInterface_53dd_DataText = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_a6e8, 1) + Const.hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid_53dd) + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid_53dd);
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_a6e8_Indx2_frameComplexUiElementAsClass_53dd_frameSimpleUiElementAsInterface_53dd_DataText = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_a6e8, 2) + Const.hyphenRightArrow + this.getFrameComplexUiElementAsClassWithId(guid_53dd) + Const.hyphenRightArrow + this.getFrameSimpleUiElementAsInterfaceWithId(guid_53dd);


      const uiElementsList_shadowRootHostComplexUiElementAsClass_a6e8_Indx1_complexUiElementAsClass_53dd_frameSimpleUiElement_53dd = this.createFrameInFrame(
        {
          dataTestId_frame_parent: page_uiElementsList_shadowRootHostComplexUiElementAsClass_a6e8_frameComplexUiElementAsClass_53dd_DataTestId,
          dataTestId_frame_child: page_uiElementsList_shadowRootHostComplexUiElementAsClass_a6e8_frameComplexUiElementAsClass_53dd_frameSimpleUiElementAsInterface_53dd_DataTestId,
          dataText_frame_child: page_uiElementsList_shadowRootHostComplexUiElementAsClass_a6e8_Indx1_frameComplexUiElementAsClass_53dd_frameSimpleUiElementAsInterface_53dd_DataText
        }
      );

      const uiElementsList_shadowRootHostComplexUiElementAsClass_a6e8_Indx2_complexUiElementAsClass_53dd_frameSimpleUiElement_53dd = this.createFrameInFrame(
        {
          dataTestId_frame_parent: page_uiElementsList_shadowRootHostComplexUiElementAsClass_a6e8_frameComplexUiElementAsClass_53dd_DataTestId,
          dataTestId_frame_child: page_uiElementsList_shadowRootHostComplexUiElementAsClass_a6e8_frameComplexUiElementAsClass_53dd_frameSimpleUiElementAsInterface_53dd_DataTestId,
          dataText_frame_child: page_uiElementsList_shadowRootHostComplexUiElementAsClass_a6e8_Indx2_frameComplexUiElementAsClass_53dd_frameSimpleUiElementAsInterface_53dd_DataText
        }
      );

      const uiElementsList_shadowRootHostComplexUiElementAsClass_a6e8_Indx1 =
        this.createShadowRootHost({ id: page_uiElementsList_shadowRootHostComplexUiElementAsClass_a6e8_Indx1_Id, elementsArray: [uiElementsList_shadowRootHostComplexUiElementAsClass_a6e8_Indx1_complexUiElementAsClass_53dd_frameSimpleUiElement_53dd] });
      const uiElementsList_shadowRootHostComplexUiElementAsClass_a6e8_Indx2 =
        this.createShadowRootHost({ id: page_uiElementsList_shadowRootHostComplexUiElementAsClass_a6e8_Indx2_Id, elementsArray: [uiElementsList_shadowRootHostComplexUiElementAsClass_a6e8_Indx2_complexUiElementAsClass_53dd_frameSimpleUiElement_53dd] });

      cell.appendChild(uiElementsList_shadowRootHostComplexUiElementAsClass_a6e8_Indx1);
      cell.appendChild(uiElementsList_shadowRootHostComplexUiElementAsClass_a6e8_Indx2);
    }
  }

  add_Page_UiElementsListOfShadowRootHostComplexUiElementsAsClass_9efe_ShadowRootHostSimpleUiElementAsInterface_9efe(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfShadowRootHostComplexUiElementsAsClass-shadowRootHostSimpleUiElementAsInterface");

    if (cell) {
      const guid = "9efe";
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_9efe_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid, 1);
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_9efe_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid, 2);

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_9efe_shadowRootHostSimpleUiElementAsInterface_9efe_DataTestId = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithoutIndex(guid) + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid);
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_9efe_Indx1_shadowRootHostSimpleUiElementAsInterface_9efe_DataText = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid, 1) + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid);
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_9efe_Indx2_shadowRootHostSimpleUiElementAsInterface_9efe_DataText = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid, 2) + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid);

      const uiElementsList_shadowRootHostComplexUiElementAsClass_9efe_Indx1_shadowRootHostSimpleUiElement_9efe = this.createShadowRootHost(
        {
          dataTestId: page_uiElementsList_shadowRootHostComplexUiElementAsClass_9efe_shadowRootHostSimpleUiElementAsInterface_9efe_DataTestId, // dataTestId,
          dataText: page_uiElementsList_shadowRootHostComplexUiElementAsClass_9efe_Indx1_shadowRootHostSimpleUiElementAsInterface_9efe_DataText // dataText
        }
      );

      const uiElementsList_shadowRootHostComplexUiElementAsClass_9efe_Indx2_shadowRootHostSimpleUiElement_9efe = this.createShadowRootHost(
        {
          dataTestId: page_uiElementsList_shadowRootHostComplexUiElementAsClass_9efe_shadowRootHostSimpleUiElementAsInterface_9efe_DataTestId, // dataTestId,
          dataText: page_uiElementsList_shadowRootHostComplexUiElementAsClass_9efe_Indx2_shadowRootHostSimpleUiElementAsInterface_9efe_DataText // dataText
        }
      );

      const uiElementsList_shadowRootHostComplexUiElementAsClass_9efe_Indx1
        = this.createShadowRootHost({ id: page_uiElementsList_shadowRootHostComplexUiElementAsClass_9efe_Indx1_Id, elementsArray: [uiElementsList_shadowRootHostComplexUiElementAsClass_9efe_Indx1_shadowRootHostSimpleUiElement_9efe] });
      const uiElementsList_shadowRootHostComplexUiElementAsClass_9efe_Indx2 =
        this.createShadowRootHost({ id: page_uiElementsList_shadowRootHostComplexUiElementAsClass_9efe_Indx2_Id, elementsArray: [uiElementsList_shadowRootHostComplexUiElementAsClass_9efe_Indx2_shadowRootHostSimpleUiElement_9efe] });

      cell.appendChild(uiElementsList_shadowRootHostComplexUiElementAsClass_9efe_Indx1);
      cell.appendChild(uiElementsList_shadowRootHostComplexUiElementAsClass_9efe_Indx2);
    }
  }

  add_Page_UiElementsListOfShadowRootHostComplexUiElementsAsClass_2377_UiElementsListOfShadowRootHostSimpleUiElementsAsInterface_cc40(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfShadowRootHostComplexUiElementsAsClass-uiElementsListOfShadowRootHostSimpleUiElementsAsInterface");

    if (cell) {
      const guid_2377 = "2377";
      const guid_cc40 = "cc40";
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_2377, 1);
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_2377, 2);

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_uiElementsList_shadowRootHostSimpleUiElementAsInterface_2377_DataTestId
        = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithoutIndex(guid_2377) + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithoutIndex(guid_cc40);


      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_Indx1_uiElementsList_shadowRootHostSimpleUiElementAsInterface_cc40_Indx1_DataText
        = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_2377, 1) + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid_cc40, 1);

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_Indx1_uiElementsList_shadowRootHostSimpleUiElementAsInterface_cc40_Indx2_DataText
        = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_2377, 1) + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid_cc40, 2);


      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_Indx2_uiElementsList_shadowRootHostSimpleUiElementAsInterface_cc40_Indx1_DataText
        = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_2377, 2) + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid_cc40, 1);

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_Indx2_uiElementsList_shadowRootHostSimpleUiElementAsInterface_cc40_Indx2_DataText
        = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_2377, 2) + Const.hyphenRightArrow + this.getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid_cc40, 2);


      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_Indx1_uiElementsList_shadowRootHostSimpleUiElementAsInterface_cc40_Indx1 = this.createShadowRootHost(
        {
          dataTestId: page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_uiElementsList_shadowRootHostSimpleUiElementAsInterface_2377_DataTestId, // dataTestId,
          dataText: page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_Indx1_uiElementsList_shadowRootHostSimpleUiElementAsInterface_cc40_Indx1_DataText // dataText
        }
      );

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_Indx1_uiElementsList_shadowRootHostSimpleUiElementAsInterface_cc40_Indx2 = this.createShadowRootHost(
        {
          dataTestId: page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_uiElementsList_shadowRootHostSimpleUiElementAsInterface_2377_DataTestId, // dataTestId,
          dataText: page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_Indx1_uiElementsList_shadowRootHostSimpleUiElementAsInterface_cc40_Indx2_DataText // dataText
        }
      );

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_Indx2_uiElementsList_shadowRootHostSimpleUiElementAsInterface_cc40_Indx1 = this.createShadowRootHost(
        {
          dataTestId: page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_uiElementsList_shadowRootHostSimpleUiElementAsInterface_2377_DataTestId, // dataTestId,
          dataText: page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_Indx2_uiElementsList_shadowRootHostSimpleUiElementAsInterface_cc40_Indx1_DataText // dataText
        }
      );

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_Indx2_uiElementsList_shadowRootHostSimpleUiElementAsInterface_cc40_Indx2 = this.createShadowRootHost(
        {
          dataTestId: page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_uiElementsList_shadowRootHostSimpleUiElementAsInterface_2377_DataTestId, // dataTestId,
          dataText: page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_Indx2_uiElementsList_shadowRootHostSimpleUiElementAsInterface_cc40_Indx2_DataText // dataText
        }
      );

      const uiElementsList_shadowRootHostComplexUiElementAsClass_2377_Indx1 =
        this.createShadowRootHost({
          id: page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_Indx1_Id,
          elementsArray: [page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_Indx1_uiElementsList_shadowRootHostSimpleUiElementAsInterface_cc40_Indx1, page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_Indx1_uiElementsList_shadowRootHostSimpleUiElementAsInterface_cc40_Indx2]
        });
      const uiElementsList_shadowRootHostComplexUiElementAsClass_2377_Indx2 =
        this.createShadowRootHost({
          id: page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_Indx2_Id,
          elementsArray: [page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_Indx2_uiElementsList_shadowRootHostSimpleUiElementAsInterface_cc40_Indx1, page_uiElementsList_shadowRootHostComplexUiElementAsClass_2377_Indx2_uiElementsList_shadowRootHostSimpleUiElementAsInterface_cc40_Indx2]
        });

      cell.appendChild(uiElementsList_shadowRootHostComplexUiElementAsClass_2377_Indx1);
      cell.appendChild(uiElementsList_shadowRootHostComplexUiElementAsClass_2377_Indx2);
    }
  }

  add_Page_UiElementsListOfShadowRootHostComplexUiElementsAsClass_378f_ShadowRootHostComplexUiElementAsClass_eea5_ShadowRootHostSimpleUiElementAsInterface_eea5(): void {
    const cell = document.getElementById("cell-page-uiElementsListOfShadowRootHostComplexUiElementsAsClass-shadowRootHostComplexUiElementAsClass-shadowRootHostSimpleUiElementAsInterface");

    if (cell) {
      const guid_378f = "378f";
      const guid_eea5 = "eea5";
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_378f_Indx1_Id = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_378f, 1);
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_378f_Indx2_Id = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_378f, 2);

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_378f_shadowRootHostComplexUiElementAsClass_eea5_DataTestId
        = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithoutIndex(guid_378f) + Const.hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid_eea5);

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_378f_shadowRootHostComplexUiElementAsClass_eea5_shadowRootHostSimpleUiElementAsInterface_eea5_DataTestId =
        page_uiElementsList_shadowRootHostComplexUiElementAsClass_378f_shadowRootHostComplexUiElementAsClass_eea5_DataTestId + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid_eea5);

      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_378f_Indx1_shadowRootHostComplexUiElementAsClass_eea5_shadowRootHostSimpleUiElementAsInterface_eea5_DataText = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_378f, 1) + Const.hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid_eea5) + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid_eea5);
      const page_uiElementsList_shadowRootHostComplexUiElementAsClass_378f_Indx2_shadowRootHostComplexUiElementAsClass_eea5_shadowRootHostSimpleUiElementAsInterface_eea5_DataText = Const.page_hyphenRightArrow + this.getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid_378f, 2) + Const.hyphenRightArrow + this.getShadowRootHostComplexUiElementAsClassWithId(guid_eea5) + Const.hyphenRightArrow + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid_eea5);

      const uiElementsList_shadowRootHostComplexUiElementAsClass_378f_Indx1_complexUiElementAsClass_eea5_shadowRootHostSimpleUiElement_eea5 = this.createShadowRootHostInShadowRootHost(
        {
          dataTestId_shadowRootHost_parent: page_uiElementsList_shadowRootHostComplexUiElementAsClass_378f_shadowRootHostComplexUiElementAsClass_eea5_DataTestId,
          dataTestId_shadowRootHost_child: page_uiElementsList_shadowRootHostComplexUiElementAsClass_378f_shadowRootHostComplexUiElementAsClass_eea5_shadowRootHostSimpleUiElementAsInterface_eea5_DataTestId,
          dataText_shadowRootHost_child: page_uiElementsList_shadowRootHostComplexUiElementAsClass_378f_Indx1_shadowRootHostComplexUiElementAsClass_eea5_shadowRootHostSimpleUiElementAsInterface_eea5_DataText
        }
      );

      const uiElementsList_shadowRootHostComplexUiElementAsClass_378f_Indx2_complexUiElementAsClass_378f_shadowRootHostSimpleUiElement_378f = this.createShadowRootHostInShadowRootHost(
        {
          dataTestId_shadowRootHost_parent: page_uiElementsList_shadowRootHostComplexUiElementAsClass_378f_shadowRootHostComplexUiElementAsClass_eea5_DataTestId,
          dataTestId_shadowRootHost_child: page_uiElementsList_shadowRootHostComplexUiElementAsClass_378f_shadowRootHostComplexUiElementAsClass_eea5_shadowRootHostSimpleUiElementAsInterface_eea5_DataTestId,
          dataText_shadowRootHost_child: page_uiElementsList_shadowRootHostComplexUiElementAsClass_378f_Indx2_shadowRootHostComplexUiElementAsClass_eea5_shadowRootHostSimpleUiElementAsInterface_eea5_DataText
        }
      );

      const uiElementsList_shadowRootHostComplexUiElementAsClass_378f_Indx1 =
        this.createShadowRootHost({
          id: page_uiElementsList_shadowRootHostComplexUiElementAsClass_378f_Indx1_Id,
          elementsArray: [uiElementsList_shadowRootHostComplexUiElementAsClass_378f_Indx1_complexUiElementAsClass_eea5_shadowRootHostSimpleUiElement_eea5]
        });
      const uiElementsList_shadowRootHostComplexUiElementAsClass_378f_Indx2 = this.createShadowRootHost({
        id: page_uiElementsList_shadowRootHostComplexUiElementAsClass_378f_Indx2_Id,
        elementsArray: [uiElementsList_shadowRootHostComplexUiElementAsClass_378f_Indx2_complexUiElementAsClass_378f_shadowRootHostSimpleUiElement_378f]
      });

      cell.appendChild(uiElementsList_shadowRootHostComplexUiElementAsClass_378f_Indx1);
      cell.appendChild(uiElementsList_shadowRootHostComplexUiElementAsClass_378f_Indx2);
    }
  }
}
