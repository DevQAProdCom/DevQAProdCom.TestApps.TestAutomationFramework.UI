import { Component } from '@angular/core';

@Component({
  selector: 'app-pg-ta-qa-test-page-html-elements-types-and-actions',
  templateUrl: './pg-ta-qa-test-page-html-elements-types-and-actions.component.html',
  styleUrls: ['./pg-ta-qa-test-page-html-elements-types-and-actions.component.css']
})

export class PgTaQaTestPageHtmlElementsTypesAndActionsComponent {
  selectedFiles: File[] = [];

  Download_File: string = "Download File";
  Upload_File: string = "Upload File";

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFiles = Array.from(input.files);
    } else {
      this.selectedFiles = [];
    }
  }

  uploadFile(): void {
    if (!this.selectedFiles || this.selectedFiles.length === 0) {
      alert('Пожалуйста, выберите файл(ы) для загрузки.');
      return;
    }

    const fileNames = this.selectedFiles.map(f => f.name).join(', ');
    console.log(fileNames);

    var uploadFileLabelWithMockResults = document.getElementById('uploadFileLabelWithMockResults');

    if (uploadFileLabelWithMockResults)
      uploadFileLabelWithMockResults.innerHTML = fileNames;

    //alert(`Файл(ы) "${fileNames}" выбраны для загрузки (реализация загрузки не добавлена).`);
  }

  downloadFile(event: Event) {
    const inputEl = document.getElementById('inputFieldForDownloadedFileName') as HTMLInputElement;

    if (!inputEl) {
      console.error("Input element not found");
      return;
    }

    const filename = inputEl.value;
    const content = this.generateRandomText();

    const blob = new Blob([content], { type: 'text/plain' });

    // Trigger download
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = filename;
    link.click();
  }

  generateRandomText(): string {
    return 'This is some random text.\nGenerated at: ' + new Date().toLocaleString();
  }
}
