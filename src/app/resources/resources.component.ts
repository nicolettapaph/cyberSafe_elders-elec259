import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MailService } from '../mail.service';

@Component({
  selector: 'app-resources',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './resources.component.html',
  styleUrl: './resources.component.css'
})
export class ResourcesComponent {

  images = [
    {
      name: 'phish1.png',
      title: 'What Is Phishing?'
    },{
      name: 'good_p.jpg',
      title: 'What Does Good Password Security Entail?'
    },{
      name: 'pass.jpeg',
      title: 'Password Security Awareness!!'
    },{
      name: 'website.png',
      title: 'How To Check If Website Is Legit or Scam?'
    },{
      name: 'privacy.jpg',
      title: 'How To Protect Your Privacy Online'
    },{
      name: 'spy.jpg',
      title: 'Is Your SmartPhone Syping?'
    },{
      name: 'insta.jpeg',
      title: 'Instagram Scams'
    },{
      name: 'type_s.jpg',
      title: 'Types of New Scams!'
    },{
      name: 'social_m.jpeg',
      title: '3 Ways To Avoid Social Media Scams'
    },{
      name: 'facebook.jpg',
      title: 'Facebook Fraud, Fake Accounts, Scams'
    },{
      name: 'personal.jpg',
      title: 'How to Protecting your Personal Data'
    },{
      name: 'Secure-Phone.jpg',
      title: 'How To Keep Your Phone Secure?'
    },{
      name: 'danger.png',
      title: 'Mobile Security Dangers!'
    }
  ]

  constructor(private mailService: MailService){}

  goToVideo(image: any){
    this.mailService.recordClickedVideoName(image)
  }
}
