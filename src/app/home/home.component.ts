import { Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { DevUIModule, CardModule } from 'ng-devui';
import { MenubarModule } from 'primeng/menubar';
import { ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterOutlet,RouterLink,DevUIModule,MenubarModule,CardModule,ButtonModule, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit{

  userLoggedIn = false;

  constructor(private router: Router) {}

  ngOnInit(): void {
    let user = window.localStorage.getItem('user');
    if(user){
      this.userLoggedIn = true;
    }
  }

  navigateToQuiz() {
    this.router.navigate(['/quiz']); // Navigate to the quiz route
  }

  navigateToResources(){
    this.router.navigate(['/resources']);
  }
navigateToTutorials() {
  this.router.navigate(['/tutorials']);
}
  handleUserAuth(){
    if(this.userLoggedIn){
      window.localStorage.removeItem('user');
      window.alert('You have been logged out!')
      this.userLoggedIn = false;
    } else{
      this.router.navigate(['/auth'])
    }
  }

}
