import { Component, Input } from '@angular/core';
import { Article } from '../../article';

@Component({
  selector: '[app-content-detail]',
  standalone: false,
  templateUrl: './content-detail.html',
  styleUrl: './content-detail.css',
})
export class ContentDetail {
  @Input()
  article: Article = new Article('', '');
}
