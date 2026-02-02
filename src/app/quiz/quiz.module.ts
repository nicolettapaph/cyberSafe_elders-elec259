import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QuizComponent } from './quiz.component';
import { RouterModule, Routes } from '@angular/router';
import { HttpClientModule } from '@angular/common/http'; // Make sure HttpClientModule is imported here

const routes: Routes = [
  { path: '', component: QuizComponent },
];

@NgModule({
  declarations: [QuizComponent],
  imports: [CommonModule, RouterModule.forChild(routes), HttpClientModule],
})
export class QuizModule {}