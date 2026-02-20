import { Component, ViewEncapsulation, AfterViewInit, Renderer2 } from '@angular/core';
import { Const } from '../Const';
import { _getShadowRoot } from '@angular/cdk/platform';
import { FrameOptions } from '../interfaces/FrameOptions';
import { FrameInFrameOptions } from '../interfaces/FrameInFrameOptions';
import { ShadowRootHostOptions } from '../interfaces/ShadowRootHostOptions';
import { ShadowRootHostInShadowRootHostOptions } from '../interfaces/ShadowRootHostInShadowRootHostOptions';

@Component({
  selector: 'app-pg-ta-qa-test-page-search-base',
  templateUrl: './pg-ta-qa-test-page-search-base.html',
  styleUrls: ['./pg-ta-qa-test-page-search-base.css'],
})

export class PgTaQaTestPageSearchBaseComponent implements AfterViewInit {

  protected page_topLevelSimpleUiElementAsInterface: string = Const.page_hyphenRightArrow + Const.topLevelSimpleUiElementAsInterface;

  constructor(protected renderer: Renderer2) { }

  ngAfterViewInit(): void {

  }

  protected getSimpleUiElementAsInterfaceWithId(guid: string): string {
    return Const.simpleUiElementAsInterface + this.getGuidInBrackets(guid);
  }

  protected getComplexUiElementAsClassWithId(guid: string): string {
    return Const.complexUiElementAsClass + this.getGuidInBrackets(guid);
  }

  protected getFrameUiElementWithId(guid: string): string {
    return Const.frameUiElement + this.getGuidInBrackets(guid);
  }

  protected getFrameSimpleUiElementAsInterfaceWithId(guid: string): string {
    return Const.frameSimpleUiElementAsInterface + this.getGuidInBrackets(guid);
  }

  protected getFrameComplexUiElementAsClassWithId(guid: string): string {
    return Const.frameComplexUiElementAsClass + this.getGuidInBrackets(guid);
  }

  protected getShadowRootHostSimpleUiElementAsInterfaceWithId(guid: string): string {
    return Const.shadowRootHostSimpleUiElementAsInterface + this.getGuidInBrackets(guid);
  }

  protected getShadowRootHostComplexUiElementAsClassWithId(guid: string): string {
    return Const.shadowRootHostComplexUiElementAsClass + this.getGuidInBrackets(guid);
  }

  protected getShadowRootWithId(guid: string): string {
    return Const.shadowRoot + this.getGuidInBrackets(guid);
  }

  protected getUiElementsListSimpleUiElementAsInterfaceWithId(guid: string, index: number): string {
    return this.getUiElementsListSimpleUiElementAsInterfaceWithIdWithoutIndex(guid) + "[" + index + "]";
  }

  protected getUiElementsListSimpleUiElementAsInterfaceWithIdWithoutIndex(guid: string): string {
    return Const.uiElementsList + this.getGuidInBrackets(guid) + Const.underscore + this.getSimpleUiElementAsInterfaceWithId(guid);
  }

  protected getUiElementsListComplexUiElementAsClassWithId(guid: string, index: number): string {
    return this.getUiElementsListComplexUiElementAsClassWithoutIndex(guid) + "[" + index + "]";
  }

  protected getUiElementsListComplexUiElementAsClassWithoutIndex(guid: string): string {
    return Const.uiElementsList + this.getGuidInBrackets(guid) + Const.underscore + this.getComplexUiElementAsClassWithId(guid);
  }

  protected getUiElementsListFrameSimpleUiElementAsInterfaceWithId(guid: string, index: number): string {
    return this.getUiElementsListFrameSimpleUiElementAsInterfaceWithoutIndex(guid) + "[" + index + "]";
  }

  protected getUiElementsListFrameComplexUiElementAsClassWithId(guid: string, index: number): string {
    return this.getUiElementsListFrameComplexUiElementAsClassWithoutIndex(guid) + "[" + index + "]";
  }

  protected getUiElementsListFrameSimpleUiElementAsInterfaceWithoutIndex(guid: string): string {
    return Const.uiElementsList + this.getGuidInBrackets(guid) + Const.underscore + this.getFrameSimpleUiElementAsInterfaceWithId(guid);
  }

  protected getUiElementsListFrameComplexUiElementAsClassWithoutIndex(guid: string): string {
    return Const.uiElementsList + this.getGuidInBrackets(guid) + Const.underscore + this.getFrameComplexUiElementAsClassWithId(guid);
  }

  protected getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithId(guid: string, index: number): string {
    return Const.uiElementsList + this.getGuidInBrackets(guid) + Const.underscore + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid) + "[" + index + "]";
  }

  protected getUiElementsListShadowRootHostSimpleUiElementAsInterfaceWithoutIndex(guid: string): string {
    return Const.uiElementsList + this.getGuidInBrackets(guid) + Const.underscore + this.getShadowRootHostSimpleUiElementAsInterfaceWithId(guid);
  }


  protected getUiElementsListShadowRootHostComplexUiElementAsClassWithId(guid: string, index: number): string {
    return Const.uiElementsList + this.getGuidInBrackets(guid) + Const.underscore + this.getShadowRootHostComplexUiElementAsClassWithId(guid) + "[" + index + "]";
  }

  protected getUiElementsListShadowRootHostComplexUiElementAsClassWithoutIndex(guid: string): string {
    return Const.uiElementsList + this.getGuidInBrackets(guid) + Const.underscore + this.getShadowRootHostComplexUiElementAsClassWithId(guid);
  }


  protected getGuidInBrackets(guid: string): string {
    return "(" + guid + ")";
  }

  protected createButtonWithId(id: string): any {
    var button = this.renderer.createElement('button');
    this.renderer.setProperty(button, 'id', id);
    this.renderer.setProperty(button, 'innerText', id);
    return button;
  }

  protected createButtonWithName(name: string, text: string): any {
    var button = this.renderer.createElement('button');
    this.renderer.setProperty(button, 'name', name);
    this.renderer.setProperty(button, 'innerText', text);
    return button;
  }

  protected createDivWithText(id: string, text?: string): any {
    var div = this.createDiv(id);
    this.renderer.setProperty(div, 'innerText', text ? text : id);
    return div;
  }

  protected createDivWithDataTestIdWithText(dataTestId: string, text?: string): any {
    var div = this.renderer.createElement('div');
    this.renderer.setAttribute(div, 'data-testid', dataTestId);
    this.renderer.setProperty(div, 'innerText', text ? text : dataTestId);
    return div;
  }

  protected createDiv(id: string): any {
    var div = this.renderer.createElement('div');
    this.renderer.setProperty(div, 'id', id);
    return div;
  }

  protected createFrame(options: FrameOptions): any {
    const frame = this.renderer.createElement('iframe');

    if (options.id)
      this.renderer.setAttribute(frame, 'id', options.id);

    if (options.dataTestId)
      this.renderer.setAttribute(frame, 'data-testid', options.dataTestId);

    if (options.dataText)
      this.renderer.setAttribute(frame, 'data-text', options.dataText);

    this.renderer.setAttribute(frame, 'class', 'search-uiElements');
    this.renderer.setStyle(frame, 'width', '100%');
    this.renderer.setStyle(frame, 'height', options.height ? `${options.height}px` : '50px');
    this.renderer.setStyle(frame, 'margin-top', options.marginTop ? `${options.marginTop}px` : '0px');
    this.renderer.setStyle(frame, 'background', options.background ? `${options.background}` : 'yellow');

    frame.onload = () => {
      const frameDocument = frame.contentDocument || frame.contentWindow?.document;

      if (frameDocument && options.elementsArray) {
        options.elementsArray.forEach((element: any) => {
          frameDocument.body.appendChild(element);
        });
      }
    };

    return frame;
  }

  protected createFrameInFrame(options: FrameInFrameOptions): any {
    options.height_frame_parent = options.height_frame_parent ? options.height_frame_parent : 150;

    const frameParent = this.createFrame({ id: options.id_frame_parent, height: options.height_frame_parent, dataTestId: options.dataTestId_frame_parent, elementsArray: options.elementsArray_frame_parent });

    frameParent.onload = () => {
      const frameDocument = frameParent.contentDocument || frameParent.contentWindow?.document;

      if (frameDocument) {
        const frameChild = this.createFrame({
          id: options.id_frame_child, height: options.height_frame_child, marginTop: 50, background: 'violet',
          dataTestId: options.dataTestId_frame_child, dataText: options.dataText_frame_child,
          elementsArray: options.elementsArray_frame_child
        });
        frameDocument.body.appendChild(frameChild);
      }
    }

    return frameParent;
  }


  protected createShadowRootHost(options: ShadowRootHostOptions): any {

    const shadowHost = this.createDiv(options.id ?? '');

    if (options.dataTestId) {
      this.renderer.setAttribute(shadowHost, 'data-testid', options.dataTestId);
    }
    if (options.dataText) {
      this.renderer.setAttribute(shadowHost, 'data-text', options.dataText);
    }

    if (shadowHost) {
      const shadowRoot = shadowHost.attachShadow({ mode: 'open' });

      if (shadowRoot) {

        // Add styles to the shadow root
        const style = document.createElement('style');
        style.textContent = `
                        :host {
                          margin-top: ${options.marginTop ? `${options.marginTop}px` : '0px'};
                          display: block;
                          height: ${options.height ? `${options.height}px` : '100px'};
                          background: ${options.background ? `${options.background}` : 'blue'};
                          border: 5px solid purple;
                        }`;
        shadowRoot.appendChild(style);

        if (options.elementsArray) {
            options.elementsArray.forEach((element: any) => {
            shadowRoot.appendChild(element);
          });
        }
      }
    }

    return shadowHost;
  }

  protected createShadowRootHostInShadowRootHost(options: ShadowRootHostInShadowRootHostOptions): any {
    const height_shadowRootHost_parent = options.height_shadowRootHost_parent ?? 150;
    const height_shadowRootHost_child = options.height_shadowRootHost_child ?? 50;

    const shadowRootHostParent = this.createShadowRootHost({
      id: options.id_shadowRootHost_parent ?? '',
      height: height_shadowRootHost_parent,
      dataTestId: options.dataTestId_shadowRootHost_parent,
      elementsArray: options.elementsArray_shadowRootHost_parent
      // dataText: options.dataText_shadowRootHost_parent // закомментировано по описанию
    });

    const shadowRootHostChild = this.createShadowRootHost({
      id: options.id_shadowRootHost_child ?? '',
      height: height_shadowRootHost_child,
      marginTop: 50,
      background: 'green',
      dataTestId: options.dataTestId_shadowRootHost_child,
      dataText: options.dataText_shadowRootHost_child,
      elementsArray: options.elementsArray_shadowRootHost_child
    });

    shadowRootHostParent.shadowRoot.appendChild(shadowRootHostChild);

    return shadowRootHostParent;
  }
}


