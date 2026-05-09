import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { FormsModule } from '@angular/forms';
import { App } from './app';
import { AppRoutingModule } from './app-routing-module';
import { Menu } from './template/menu/menu';
import { Introduction } from './template/introduction/introduction';
import { Content } from './template/content/content';
import { Footer } from './template/footer/footer';
import { ContentDetail } from './template/content-detail/content-detail';

@NgModule({
  declarations: [App, Menu, Introduction, Content, Footer, ContentDetail],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [],
  bootstrap: [App],
})
export class AppModule {}
