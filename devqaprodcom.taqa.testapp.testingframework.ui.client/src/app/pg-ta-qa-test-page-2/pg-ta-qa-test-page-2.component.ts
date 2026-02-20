import { Component, ViewChild, ElementRef, Renderer2, ViewContainerRef, ComponentFactoryResolver, Type, ComponentRef, ViewRef } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { TestTable } from "../test-table/test-table.component";
//import { CdkVirtualScrollViewport } from '@angular/cdk/scrolling';
//import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pg-ta-qa-test-page-2',
  templateUrl: './pg-ta-qa-test-page-2.component.html',
  styleUrls: ['./pg-ta-qa-test-page-2.component.css']
})
export class PgTaQaTestPageComponent2 {

  @ViewChild('paragraph', { static: true })
  container: ElementRef | undefined;
  @ViewChild('container', { read: ViewContainerRef })
  viewContainerRef: ViewContainerRef | undefined;

  //@ViewChild('DeletableTable', { static: true })
  //deletableTable: ElementRef | undefined;

  //@ViewChild('Refreshed Paragraph', { static: true }) container: ElementRef | undefined;
  isVisible = false;
  existsInTheDom = false;


  @ViewChild('dynamicComponentContainer', { read: ViewContainerRef }) dynamicComponentContainer: ViewContainerRef | undefined;
  dynamicComponentRef: ComponentRef<TestTable> | undefined;



  constructor(private renderer: Renderer2, private elementRef: ElementRef, private titleService: Title, private componentFactoryResolver: ComponentFactoryResolver) { }

  // Keep track of list of generated components for removal purposes
  components: ComponentRef<any>[] = [];

  ngOnInit() {
    setTimeout(() => {

      this.titleService.setTitle('Test Page 2');

      this.existsInTheDom = true;

    },
      5000); // 15 seconds in milliseconds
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

  RefreshTable() {
    var element = document.getElementById('Row2Cell1');
    if (element != null)
      element.innerText = "NEW TEXT";
  }

  AddTable() {
    const factory = this.componentFactoryResolver.resolveComponentFactory(TestTable);
    if (this.dynamicComponentContainer != null)
      this.dynamicComponentRef = this.dynamicComponentContainer.createComponent(factory);
  }

  RemoveTable() {
    if (this.dynamicComponentRef) {
      this.dynamicComponentRef.destroy();
    }
  }

  RemoveCell() {

    const row_container = document.getElementById("parentRowWithCellToRemove");
    console.log("RemoveCell");

    if (row_container) {
      //const elementToRemove = container.querySelector(':nth-child(2)'); // Select the second child
      const cellToRemove = document.getElementById("Row2Cell1"); // Select the second child
      if (cellToRemove)
        if (cellToRemove.parentNode)
          cellToRemove.parentNode.removeChild(cellToRemove);
    }
  }

  AddCell() {
    const row_container = document.getElementById("parentRowWithCellToRemove");
    if (row_container) {
      const newThElement = this.renderer.createElement('th');
      newThElement.setAttribute("id","Row2Cell1");
      const text = this.renderer.createText('RESTORED CELL TEXT');

      this.renderer.appendChild(newThElement, text);
      this.renderer.appendChild(row_container, newThElement);
    }
  }

  onMouseClick(event: Event) {

    event.preventDefault();
    const clickButton = document.getElementById('Mouse Click/DoubleClick Button') as HTMLButtonElement;

    if (clickButton) {
      clickButton.textContent = 'Button Name After Mouse Click';
    }
  }

  onMouseDoubleClick(event: Event) {

    event.preventDefault();
    const clickButton = document.getElementById('Mouse Click/DoubleClick Button') as HTMLButtonElement;

    if (clickButton) {
      clickButton.textContent = 'Button Name After Mouse Double Click';
    }
  }

  onMouseContextRightClick(event: Event) {

    event.preventDefault();
    const clickButton = document.getElementById('Mouse Context/Right Click Button') as HTMLButtonElement;

    if (clickButton) {
      clickButton.textContent = 'Button Name After Mouse Context/Right Click';
    }
  }

  onMouseEnter(event: Event) {

    event.preventDefault();
    const hoverButton = document.getElementById('Mouse Hover Button') as HTMLButtonElement;

    if (hoverButton) {
      hoverButton.textContent = 'Button Name After Mouse Hover';
    }
  }

  onMouseDown(event: Event) {
    event.preventDefault();
    const mouseDownButton = document.getElementById('Mouse Down Button') as HTMLButtonElement;

    if (mouseDownButton) {
      mouseDownButton.textContent = 'Button Name After Mouse Down';
    }
  }

  onMouseUp(event: Event) {
    event.preventDefault();
    const mouseUpButton = document.getElementById('Mouse Up Button') as HTMLButtonElement;

    if (mouseUpButton) {
      mouseUpButton.textContent = 'Button Name After Mouse Up';
    }
  }

  onMouseEnterDiv(event: Event) {

    event.preventDefault();
    const hoverDiv = document.getElementById('Mouse Move By Offset Inner Div') as HTMLButtonElement;

    if (hoverDiv) {
      hoverDiv.style.backgroundColor = "rgba(0,255,127,1)";
    }
  }

  onMouseLeaveDiv(event: Event) {

    event.preventDefault();
    const hoverDiv = document.getElementById('Mouse Move By Offset Inner Div') as HTMLButtonElement;

    if (hoverDiv) {
      hoverDiv.style.backgroundColor = "rgba(255,215,0,1)";
    }
  }

  onElementForPageMouseMove_MouseEnter(event: Event) {
    event.preventDefault();
    const mouseUpButton = document.getElementById('Element for Page Mouse Move') as HTMLButtonElement;

    if (mouseUpButton) {
      mouseUpButton.textContent = 'Element for Page Mouse Move - Content After Mouse Move';
    }
  }

  downloadFile(event: Event) {

    //window.alert("This is an alert message.");


    const content = this.generateRandomText();
    const filename = 'random-file.txt';
    const blob = new Blob([content], { type: 'text/plain' });

    // Trigger download
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = filename;
    link.click();
  }



  //@ViewChild('downloadLink') downloadLink: ElementRef | undefined;

  //downloadFile(event: Event) {
  //  const content = 'This is a sample text file content';
  //  const filename = 'sample.txt';

  //  const blob = new Blob([content], { type: 'text/plain' });

  //  const url = window.URL.createObjectURL(blob);
  //  if (this.downloadLink) {

  //    this.downloadLink.nativeElement.href = url;
  //    this.downloadLink.nativeElement.download = filename;

  //    // Simulate a click to trigger the download prompt
  //    this.downloadLink.nativeElement.click();
  //  }


  //  // Release the URL object to free memory
  //  window.URL.revokeObjectURL(url);
  //}




  generateRandomText(): string {
    return 'This is some random text.\nGenerated at: ' + new Date().toLocaleString();
  }


  //addComponent(componentClass: Type<any>) {
  //  // Create component dynamically inside the ng-template
  //  const componentFactory = this.componentFactoryResolver.resolveComponentFactory(componentClass);

  //  if (this.viewContainerRef != null) {
  //    const component = this.viewContainerRef.createComponent(componentFactory);

  //    // Push the component so that we can keep track of which components are created
  //    this.components.push(component);
  //  }
  //}

  //removeComponent(componentClass: Type<any>) {
  //  // Find the component
  //  const component = this.components.find((component) => component.instance instanceof componentClass);
  //  if (component != null) {
  //    const componentIndex = this.components.indexOf(component);

  //    if (componentIndex !== -1) {
  //      // Remove component from both view and array

  //      if (this.viewContainerRef != null) {
  //        this.viewContainerRef.remove(this.viewContainerRef.indexOf(component));
  //        this.components.splice(componentIndex, 1);
  //      }
  //    }
  //  }
  //}
}
