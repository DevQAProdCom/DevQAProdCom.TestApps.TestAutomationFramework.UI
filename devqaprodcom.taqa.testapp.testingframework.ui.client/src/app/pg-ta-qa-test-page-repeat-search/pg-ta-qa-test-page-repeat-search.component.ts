import { Component, ViewChild, ElementRef, Renderer2, ViewContainerRef, ComponentFactoryResolver, Type, ComponentRef, ViewRef } from '@angular/core';


@Component({
  selector: 'app-pg-ta-qa-test-page-repeat-search',
  templateUrl: './pg-ta-qa-test-page-repeat-search.component.html',
  styleUrls: ['./pg-ta-qa-test-page-repeat-search.component.css']
})



export class PgTaQaTestPageRepeatSearch {
  @ViewChild('baseDiv', { static: true }) baseDiv!: ElementRef;
  @ViewChild('secondDiv', { static: true }) secondDiv!: ElementRef;

  @ViewChild('div1', { static: true }) div1!: ElementRef;
  @ViewChild('myButton', { static: true }) button!: ElementRef;

  constructor(private renderer: Renderer2) { }

  buttonText: string = "ButtonText";

  RefreshElementsData() {
    this.buttonText = "ButtonTextChanged";

    //this.renderer.removeChild(this.div1.nativeElement, this.button.nativeElement);
    this.renderer.removeChild(this.baseDiv.nativeElement, this.div1.nativeElement);

    //this.renderer.removeChild(this.container.nativeElement, this.button.nativeElement);


    setTimeout(() => {
      //this.renderer.appendChild(this.container.nativeElement, this.button.nativeElement);
      //this.renderer.appendChild(this.div1.nativeElement, this.button.nativeElement);
      this.renderer.appendChild(this.secondDiv.nativeElement, this.div1.nativeElement);
    }, 3000);
  }
}
