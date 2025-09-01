import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { NewsCardComponent } from '../components/news-card/news-card.component';
import { HeaderComponent } from '../components/header/header.component';

@NgModule({
  declarations: [
    NewsCardComponent,
    HeaderComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule
  ],
  exports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    NewsCardComponent,
    HeaderComponent
  ]
})
export class SharedModule {}
