import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { ScrollingModule } from '@angular/cdk/scrolling';
import { CommonModule } from '@angular/common';
import { CdkDrag, CdkDropList, } from '@angular/cdk/drag-drop';
import { AppComponent } from './app.component';
import { NavMenuComponent } from './nav-menu/nav-menu.component';
import { HomeComponent } from './home/home.component';
import { CounterComponent } from './counter/counter.component';
import { FetchDataComponent } from './fetch-data/fetch-data.component';
import { PgTaQaTestPageComponent } from './pg-ta-qa-test-page/pg-ta-qa-test-page.component';
import { PgTaQaTestPageComponent2 } from './pg-ta-qa-test-page-2/pg-ta-qa-test-page-2.component';
import { PgTaQaTestPageScrollComponent } from './pg-ta-qa-test-page-scroll/pg-ta-qa-test-page-scroll.component';
import { PgTaQaTestPageDragAndDropComponent } from './pg-ta-qa-test-page-drag-and-drop/pg-ta-qa-test-page-drag-and-drop.component';
import { PgTaQaTestPageKeyboardComponent } from './pg-ta-qa-test-page-keyboard/pg-ta-qa-test-page-keyboard.component';
import { PgTaQaTestPageFrameTopLevelComponent } from './pg-ta-qa-test-page-frame-top-level/pg-ta-qa-test-page-frame-top-level.component';
import { PgTaQaTestPageFrameInsideFrameComponent } from './pg-ta-qa-test-page-frame-inside-frame/pg-ta-qa-test-page-frame-inside-frame.component';
import { PgTaQaTestPageFramesComponent } from './pg-ta-qa-test-page-frames/pg-ta-qa-test-page-frames.component';
import { PgTaQaTestPageRepeatSearch } from './pg-ta-qa-test-page-repeat-search/pg-ta-qa-test-page-repeat-search.component';
import { PgTaQaTestPageTab1Component } from './pg-ta-qa-test-page-tab1/pg-ta-qa-test-page-tab1.component';
import { PgTaQaTestPageTab2Component } from './pg-ta-qa-test-page-tab2/pg-ta-qa-test-page-tab2.component';
import { PgTaQaTestPageTab3Component } from './pg-ta-qa-test-page-tab3/pg-ta-qa-test-page-tab3.component';
import { PgTaQaTestPageLoginComponent } from './pg-ta-qa-test-page-login/pg-ta-qa-test-page-login.component';
import { PgTaQaTestPageHomeComponent } from './pg-ta-qa-test-page-home/pg-ta-qa-test-page-home.component';
import { PgTaQaTestPageSearchRelativeToBeginningOfPageComponent } from './pg-ta-qa-test-page-search-relative-to-beginning-of-page/pg-ta-qa-test-page-search-relative-to-beginning-of-page.component';
import { PgTaQaTestPageSearchRelativeToComplexUiElementComponent } from './pg-ta-qa-test-page-search-relative-to-complex-uielement/pg-ta-qa-test-page-search-relative-to-complex-uielement.component';
import { PgTaQaTestPageSearchRelativeToListOfComplexUiElementsComponent } from './pg-ta-qa-test-page-search-rel-to-list-of-complex-uielements/pg-ta-qa-test-page-search-rel-to-list-of-complex-uielements.component';
import { PgTaQaTestPageSearchRelativeToFrameComplexUiElementComponent } from './pg-ta-qa-test-page-search-relative-to-frame-complex-uielement/pg-ta-qa-test-page-search-relative-to-frame-complex-uielement.component';
import { PgTaQaTestPageSearchRelativeToShadowRootHostComplexUiElementComponent } from './pg-ta-qa-test-page-search-rel-to-srh-complex-uielement/pg-ta-qa-test-page-search-rel-to-srh-complex-uielement.component';
import { PgTaQaTestPageSearchRelativeToListOfFrameComplexUiElementsComponent } from './pg-ta-qa-test-page-search-rel-to-list-of-f-complex-uielements/pg-ta-qa-test-page-search-rel-to-list-of-f-complex-uielements.component';
import { PgTaQaTestPageSearchRelativeToListOfShadowRootHostComplexUiElementsComponent } from './pg-ta-qa-test-page-search-rel-to-l-of-srh-complex-uielements/pg-ta-qa-test-page-search-rel-to-l-of-srh-complex-uielements.component';
import { PgTaQaTestPageSearchRelativeTo2FramesComplexUiElementsComponent } from './pg-ta-qa-test-page-search-relative-to-2fr-complex-uielements/pg-ta-qa-test-page-search-relative-to-2fr-complex-uielements.component';
import { PgTaQaTestPageSearchRelativeTo2ShadowRootHostsComplexUiElementsComponent } from './pg-ta-qa-test-page-search-relative-to-2sr-complex-uielements/pg-ta-qa-test-page-search-relative-to-2sr-complex-uielements.component';
import { PgTaQaTestPageHtmlElementsTypesAndActionsComponent } from './pg-ta-qa-test-page-html-elements-types-and-actions/pg-ta-qa-test-page-html-elements-types-and-actions.component';

import { PgTaQaTestPageSeleniumComponent } from './pg-ta-qa-test-page-selenium/pg-ta-qa-test-page-selenium.component';
import { PgTaQaTestPageUiInteractorConfigurationComponent } from './pg-ta-qa-test-page-ui-interactor-configuration/pg-ta-qa-test-page-ui-interactor-configuration.component';
import { PgTaQaTestPageMouseActionsComponent } from './pg-ta-qa-test-page-mouse-actions/pg-ta-qa-test-page-mouse-actions.component';
import { PgTaQaTestPageUiElementBehaviorsGeneralComponent } from './pg-ta-qa-test-page-uielement-behaviors-general/pg-ta-qa-test-page-uielement-behaviors-general.component';


@NgModule({
  declarations: [
    AppComponent,
    NavMenuComponent,
    HomeComponent,
    CounterComponent,
    FetchDataComponent,
    PgTaQaTestPageComponent,
    PgTaQaTestPageComponent2,
    PgTaQaTestPageScrollComponent,
    PgTaQaTestPageDragAndDropComponent,
    PgTaQaTestPageKeyboardComponent,
    PgTaQaTestPageFrameTopLevelComponent,
    PgTaQaTestPageFrameInsideFrameComponent,
    PgTaQaTestPageFramesComponent,
    PgTaQaTestPageRepeatSearch
  ],
  imports: [
    BrowserModule.withServerTransition({ appId: 'ng-cli-universal' }),
    HttpClientModule,
    FormsModule,
    ScrollingModule,
    CommonModule,
    RouterModule.forRoot([
      { path: '', component: HomeComponent, pathMatch: 'full' },
      { path: 'counter', component: CounterComponent },
      { path: 'fetch-data', component: FetchDataComponent },
      { path: 'TestPage', component: PgTaQaTestPageComponent },
      { path: 'TestPage2', component: PgTaQaTestPageComponent2 },
      { path: 'ScrollTestPage', component: PgTaQaTestPageScrollComponent },
      { path: 'DragAndDropTestPage', component: PgTaQaTestPageDragAndDropComponent },
      { path: 'KeyboardTestPage', component: PgTaQaTestPageKeyboardComponent },
      { path: 'FrameTopLevelPage', component: PgTaQaTestPageFrameTopLevelComponent },
      { path: 'FrameInsideFramePage', component: PgTaQaTestPageFrameInsideFrameComponent },
      { path: 'FramesTestPage', component: PgTaQaTestPageFramesComponent },
      { path: 'RepeatSearchTestPage', component: PgTaQaTestPageRepeatSearch },
      { path: 'SomePath/TestPageTab1', component: PgTaQaTestPageTab1Component },
      { path: 'SomePath/TestPageTab2', component: PgTaQaTestPageTab2Component },
      { path: 'SomePath2/TestPageTab3', component: PgTaQaTestPageTab3Component },
      { path: 'LoginTestPage', component: PgTaQaTestPageLoginComponent },
      { path: 'HomeTestPage', component: PgTaQaTestPageHomeComponent },
      { path: 'TestPage_UiElementsSearchRelativeToBeginningOfPage', component: PgTaQaTestPageSearchRelativeToBeginningOfPageComponent },
      { path: 'TestPage_UiElementsSearchRelativeToComplexUiElementAsClass', component: PgTaQaTestPageSearchRelativeToComplexUiElementComponent },
      { path: 'TestPage_UiElementsSearchRelativeToUiElementsListOfComplexUiElementsAsClass', component: PgTaQaTestPageSearchRelativeToListOfComplexUiElementsComponent },

      { path: 'TestPage_UiElementsSearchRelativeToFrameComplexUiElementAsClass', component: PgTaQaTestPageSearchRelativeToFrameComplexUiElementComponent },
      { path: 'TestPage_UiElementsSearchRelativeToUiElementsListOfFrameComplexUiElementsAsClass', component: PgTaQaTestPageSearchRelativeToListOfFrameComplexUiElementsComponent },

      { path: 'TestPage_UiElementsSearchRelativeToShadowRootHostComplexUiElementAsClass', component: PgTaQaTestPageSearchRelativeToShadowRootHostComplexUiElementComponent },
      { path: 'TestPage_UiElementsSearchRelativeToUiElementsListOfShadowRootHostComplexUiElementsAsClass', component: PgTaQaTestPageSearchRelativeToListOfShadowRootHostComplexUiElementsComponent },

      { path: 'TestPage_UiElementsSearchRelativeTo2FramesComplexUiElementsAsClass', component: PgTaQaTestPageSearchRelativeTo2FramesComplexUiElementsComponent },
      { path: 'TestPage_UiElementsSearchRelativeTo2ShadowRootHostsComplexUiElementsAsClass', component: PgTaQaTestPageSearchRelativeTo2ShadowRootHostsComplexUiElementsComponent },

      { path: 'HtmlElementsTypesAndActionsTestPage', component: PgTaQaTestPageHtmlElementsTypesAndActionsComponent },
      { path: 'UiInteractorConfigurationTestPage', component: PgTaQaTestPageUiInteractorConfigurationComponent },

      { path: 'TestPage_Selenium', component: PgTaQaTestPageSeleniumComponent },
      { path: 'TestPage_MouseActions', component: PgTaQaTestPageMouseActionsComponent },
      { path: 'TestPage_UiElementBehaviors_General', component: PgTaQaTestPageUiElementBehaviorsGeneralComponent }
    ]),
    CdkDrag,
    CdkDropList
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
