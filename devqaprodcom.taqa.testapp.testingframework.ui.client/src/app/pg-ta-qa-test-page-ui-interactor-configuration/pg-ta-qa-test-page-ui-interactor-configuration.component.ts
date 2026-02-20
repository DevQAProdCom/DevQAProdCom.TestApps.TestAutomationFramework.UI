import { Component } from '@angular/core';

@Component({
  selector: 'app-pg-ta-qa-test-page-ui-interactor-configuration',
  templateUrl: './pg-ta-qa-test-page-ui-interactor-configuration.component.html',
  styleUrls: ['./pg-ta-qa-test-page-ui-interactor-configuration.component.css']
})

export class PgTaQaTestPageUiInteractorConfigurationComponent {
  selectedFiles: File[] = [];

  Download_File: string = "Download File";

  downloadFile(): void {
    // Здесь должна быть логика скачивания файла с сервера
    // Например, через сервис с использованием HttpClient
    // Пример:
    // this.fileService.download().subscribe(...)

    const myText = 'Hi!\r\n';
    const blob = new Blob([myText], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'foo.txt';
    a.click();

    window.URL.revokeObjectURL(url);
    //alert('Файл скачан (реализация скачивания завершена).');
    //alert('Загрузка файла (реализация скачивания не добавлена).');
  }
}
