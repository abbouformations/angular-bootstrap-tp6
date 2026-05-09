import { Component } from '@angular/core';
import { Article } from '../../article';

@Component({
  selector: 'app-content',
  standalone: false,
  templateUrl: './content.html',
  styleUrl: './content.css',
})
export class Content {
  datas: Article[] = [
    new Article('Formation Angular', 'Forms, Router, Materials, ...'),
    new Article('Formation Java', 'JDK, JRE, les APIs, ...'),
    new Article('Formation Spring', 'Spring IOC, Spring AOP, ...'),
    new Article('Formation Angular', 'Forms, Reactive Forms, Routing, ...'),
    new Article('Formation React', 'Forms, Router, Materials, ...'),
  ];
}
