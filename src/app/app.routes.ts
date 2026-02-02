import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { TutorialsComponent } from './tutorials/tutorials.component';
import { Tutorial1Component } from './tutorials/tutorial1/tutorial1.component';
import { Tutorial2Component } from './tutorials/tutorial2/tutorial2.component';
import { Tutorial3Component } from './tutorials/tutorial3/tutorial3.component';
import { Tutorial4Component } from './tutorials/tutorial4/tutorial4.component';
import { Tutorial5Component } from './tutorials/tutorial5/tutorial5.component';
import { Tutorial6Component } from './tutorials/tutorial6/tutorial6.component';
import { ResourcesComponent } from './resources/resources.component';
import { LoginComponent } from './login/login.component';
import { VboxComponent } from './vbox/vbox.component';
import { VideoPageHtmlComponent } from './video-page.html/video-page.html.component';


export const routes: Routes = [
  { path: '', component: HomeComponent },
  {
    path: 'tutorials', component: TutorialsComponent,
    children: [
      { path: 'tutorial1', component: Tutorial1Component },
      { path: 'tutorial2', component: Tutorial2Component },
      { path: 'tutorial3', component: Tutorial3Component },
      { path: 'tutorial4', component: Tutorial4Component },
      { path: 'tutorial5', component: Tutorial5Component },
      { path: 'tutorial6', component: Tutorial6Component },
      
    ]
  },
  { path: 'quiz', loadChildren: () => import('./quiz/quiz.module').then(m => m.QuizModule) },
  { path: 'resources', component: ResourcesComponent },
  { path: 'vbox', component: VboxComponent},
  { path: 'auth', component: LoginComponent},
  { path: 'video-page', component: VideoPageHtmlComponent}
];
