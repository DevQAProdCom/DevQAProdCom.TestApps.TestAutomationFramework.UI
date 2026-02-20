export class Const {
  static readonly TAB1 = 'Tab1';
  static readonly TAB2 = 'Tab2';
  static readonly TAB3 = 'Tab3';

  static readonly CLICK_TO_CHECK_COOKIE = 'Click to check Cookie';

  static readonly COOKIE_A_NAME = 'cookieAName';
  static readonly COOKIE_A_VALUE = 'cookieAValue';
  static get messageForCookieA(): string {
    return `Cookie with name "${this.COOKIE_A_NAME}" and value "${this.COOKIE_A_VALUE}" -`;
  }

  static getCheckCookieAFoundButtonText(tabName: string): string {
    return `${tabName}: ${this.messageForCookieA} Found!`;
  }

  static getCheckCookieANotFoundButtonText(tabName: string): string {
    return `${tabName}: ${this.messageForCookieA} Not Found!`;
  }

  static readonly COOKIE_B_NAME = 'cookieBName';
  static readonly COOKIE_B_VALUE = 'cookieBValue';
  static get messageForCookieB(): string {
    return `Cookie with name "${this.COOKIE_B_NAME}" and value "${this.COOKIE_B_VALUE}" -`;
  }

  static getCheckCookieButtonText(tabName: string): string {
    return `${tabName} ${this.CLICK_TO_CHECK_COOKIE}`;
  }

  static getCheckCookieBFoundButtonText(tabName: string): string {
    return `${tabName}: ${this.messageForCookieB} Found!`;
  }

  static getCheckCookieBNotFoundButtonText(tabName: string): string {
    return `${tabName}: ${this.messageForCookieB} Not Found!`;
  }
  static readonly hyphenRightArrow = '->';
  static readonly underscore = '_';
  static readonly page = 'page';
  static readonly Page = 'Page';
  static readonly page_hyphenRightArrow = this.page + this.hyphenRightArrow;
  static readonly Page_hyphenRightArrow = this.Page + this.hyphenRightArrow;
  static readonly UiElementBehaviors = 'UiElementBehaviors';
  static readonly UiElementBehaviors_hyphenRightArrow = this.UiElementBehaviors + this.hyphenRightArrow;
  static readonly RemoveAttributeJs = "RemoveAttributeJs";
  static readonly style = "style";

  static readonly frame = 'frame';
  static readonly frameUiElement = 'frameUiElement';
  static readonly frameSimpleUiElementAsInterface = 'frameSimpleUiElementAsInterface';
  static readonly frameComplexUiElementAsClass = 'frameComplexUiElementAsClass';
  static readonly shadowRoot = 'shadow-root';
  static readonly shadowRootHostSimpleUiElementAsInterface = 'shadowRootHostSimpleUiElementAsInterface';
  static readonly shadowRootHostComplexUiElementAsClass = 'shadowRootHostComplexUiElementAsClass';

  static readonly shadowRoot_hyphenRightArrow = this.shadowRoot + this.hyphenRightArrow;
  static readonly simpleUiElementAsInterface = 'simpleUiElementAsInterface';
  
  static readonly complexUiElementAsClass = 'complexUiElementAsClass';
  static readonly listOfSimpleUiElementsAsInterface = 'listOfSimpleUiElementsAsInterface'
  static readonly uiElementsList = 'uiElementsList';
  static readonly topLevelSimpleUiElementAsInterface = 'topLevelSimpleUiElementAsInterface';

  //Headers
  static readonly Simple_UiElement_As_Interface = 'Simple_UiElement_As_Interface';
  static readonly UiElementsList_Of_Simple_UiElements_As_Interface = 'UiElements_List_Of_Simple_UiElements_As_Interface'

  static readonly Complex_UiElement_As_Class = 'Complex_UiElement_As_Class';
  static readonly UiElementsList_Of_Complex_UiElements_As_Class = 'UiElements_List_Of_Complex_UiElements_As_Class'

  static readonly Frame_Simple_UiElement_As_Interface = 'Frame_Simple_UiElement_As_Interface'
  static readonly Frame_Complex_UiElement_As_Class = 'Frame_Complex_UiElement_As_Class'
  static readonly UiElementsList_Of_Frame_Simple_UiElements_As_Interface = 'UiElements_List_Of_Frame_Simple_UiElements_As_Interface'
  static readonly UiElementsList_Of_Frame_Complex_UiElements_As_Class = 'UiElements_List_Of_Frame_Complex_UiElements_As_Class'


  static readonly ShadowRootHost_Simple_UiElement_As_Interface = 'ShadowRootHost_Simple_UiElement_As_Interface'
  static readonly ShadowRootHost_Complex_UiElement_As_Class = 'ShadowRootHost_Complex_UiElement_As_Class'
  static readonly UiElementsList_Of_ShadowRootHost_Simple_UiElements_As_Interface = 'UiElements_List_Of_ShadowRootHost_Simple_UiElements_As_Interface'
  static readonly UiElementsList_Of_ShadowRootHost_Complex_UiElements_As_Class = 'UiElements_List_Of_ShadowRootHost_Complex_UiElements_As_Class'


  //static readonly APP_NAME: string = 'My Angular App';
  //static readonly API_URL: string = 'https://api.example.com';
  //static readonly TIMEOUT: number = 5000; // Timeout in milliseconds
  //static readonly DEFAULT_LANGUAGE: string = 'en';
  //static readonly SUPPORTED_LANGUAGES: string[] = ['en', 'es', 'fr'];

  //// You can also group constants logically
  //static readonly UserRoles = {
  //  ADMIN: 'admin',
  //  USER: 'user',
  //  GUEST: 'guest',
  //};

  //static readonly ErrorMessages = {
  //  NOT_FOUND: 'Resource not found',
  //  UNAUTHORIZED: 'You are not authorized to perform this action',
  //  SERVER_ERROR: 'An error occurred on the server',
  //};
}
