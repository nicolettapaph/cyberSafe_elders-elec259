import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ToolbarModule } from 'primeng/toolbar';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tutorials',
  standalone: true,
  imports: [RouterModule, ToolbarModule, AvatarModule, ButtonModule],
  templateUrl: './tutorials.component.html',
  styleUrl: './tutorials.component.css'
})
export class TutorialsComponent {
  constructor(private router: Router) { }

  navigateToHome() {
    this.router.navigate(['/']); // This navigates to the home page
  }
}
