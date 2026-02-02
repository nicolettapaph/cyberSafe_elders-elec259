import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { RouterOutlet,RouterLink } from '@angular/router';
import { DevUIModule } from 'ng-devui';
import { ButtonModule } from 'primeng/button';
import { MenubarModule } from 'primeng/menubar';
import { CardModule } from 'primeng/card';
//import { HeaderComponent } from './header/header.component'; 
//import { NavigationComponent } from './navigation/navigation.component';
import { FeaturesComponent } from './features/features.component';
//import { FooterComponent } from './footer/footer.component';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterOutlet,RouterLink,DevUIModule, ButtonModule,MenubarModule,CardModule],
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit{
    title = 'CyberSafe Elders';

    constructor(private router: Router) {}

    ngOnInit(): void {      
      // this.router.navigate(['/'])
    }

    isStandalonePage(): boolean {
      const nonStandaloneRoutes = ['/', '/home']; 
      return !nonStandaloneRoutes.includes(this.router.url);
    }

    navigateToQuiz() {
      this.router.navigate(['/quiz']); // Navigate to the quiz route
    }

    navigateToTutorials() {
      this.router.navigate(['/tutorials']);
    }

    navigateToHome(){
      this.router.navigate(['/home']);
    }
    navigateToResources(){
      this.router.navigate(['/resources']);
    }
}
