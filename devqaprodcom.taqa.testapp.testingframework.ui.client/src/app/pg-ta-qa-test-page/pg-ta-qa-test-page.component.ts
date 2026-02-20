import { Component, ViewChild, ElementRef, Renderer2 } from '@angular/core';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-pg-ta-qa-test-page',
  templateUrl: './pg-ta-qa-test-page.component.html',
  styleUrls: ['./pg-ta-qa-test-page.component.css']
})
export class PgTaQaTestPageComponent{

  @ViewChild('paragraph', { static: true }) container: ElementRef | undefined;

  //@ViewChild('Refreshed Paragraph', { static: true }) container: ElementRef | undefined;
  isVisible = false;
  existsInTheDom = false;

  constructor(private renderer: Renderer2, private elementRef: ElementRef, private titleService: Title) { }

  ngOnInit() {
    setTimeout(() => {
      var element = document.getElementById("presentInDomButNotVisibleButton");
      if (element != null)
        element.style.visibility = "visible";


      var element2 = document.getElementById("presentInDomWaitToBecomeNotVisibleButton");
      if (element2 != null)
        element2.style.visibility = "hidden";

      var element3 = document.getElementById("waitToNotExistInDomButton");
      if (element3 != null)
        element3.remove();

      this.titleService.setTitle('Home Page');

      this.existsInTheDom = true;

    }, 5000); // 15 seconds in milliseconds
  }

  DeleteRefreshedParagraph() {
    if (this.container) {
      console.log(this.container);
      const elementToRemove = document.getElementById('Refreshed Paragraph');
      console.log(elementToRemove);
      this.container.nativeElement.removeChild(elementToRemove);

    }
  }

  AddRefreshedParagraph() {
    const newElement = this.renderer.createElement('p');
    const text = this.renderer.createText('Some Newly Added Paragraph');
    this.renderer.setAttribute(newElement, "id", "Refreshed Paragraph");
    this.renderer.appendChild(newElement, text);

    if (this.container)
      this.renderer.appendChild(this.container.nativeElement, newElement);

    console.log('Added Paragraph!');
  }

}
