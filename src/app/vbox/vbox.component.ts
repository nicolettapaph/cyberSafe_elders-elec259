import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MailService } from '../mail.service';
import { DetailsComponent } from "../details/details.component";
import { Router, RouterLink } from '@angular/router';
import { TncComponent } from '../tnc/tnc.component';

@Component({
  selector: 'app-vbox',
  standalone: true,
  imports: [CommonModule, DetailsComponent, RouterLink, TncComponent],
  templateUrl: './vbox.component.html',
  styleUrl: './vbox.component.css'
})
export class VboxComponent {
  mails: any[] = []
  mailToDisplay: any;
  mailSelected: boolean = false;
  selectedMailDetails: any;
  recordLinkClick = false;
  linksClicked = 0;
  tncOpen = false;
  repliedMailRead = false;
  replyinitiated = false;
  replyString = "";
  mailsVisited: any[] = []

  constructor(private mailService: MailService, private router: Router){}

  ngOnInit(): void {
    let user = window.localStorage.getItem('user');
    if(!user){
      this.router.navigate(['/auth'])
    }
    setTimeout(() => {
      this.mailsToBeShown();
    }, 1000);
    this.mailService.linkClosed.subscribe(o => {
      if(o){
        this.recordLinkClick = false;
        if(this.mailToDisplay['type'] != 'reply'){
          this.linksClicked = this.linksClicked + 1;
          this.mailsToBeShown()
        }
      }
    })
    this.mailService.tncClosed.subscribe(o => {
      if(o){
        this.tncOpen = false;
      }
    })
  }

  searchMail(e:any){
  }

  selectedMail(mail: any){
    this.selectedMailDetails = mail;
    this.mailSelected = true;
    this.replyinitiated = false;
    if(mail.id){
      this.mailToDisplay = this.mailService.returnSelectedMail(mail.id);
      if(!this.mailsVisited.includes(4) && this.linksClicked > 2){
        this.repliedMailRead = true;
        setTimeout(() => {
          this.linksClicked = this.linksClicked + 1;
          this.mailsToBeShown();
        }, 5000);
      } else{
        this.repliedMailRead = false;
      }
      this.mailsVisited.push(this.mailToDisplay['id'])
    }
  }

  linkClicked(){
    this.recordLinkClick = true
  }

  mailsToBeShown(){
    let index = this.linksClicked + 1;
    let i = 0;
    this.mails = []
    while(i < index){
      this.mails.push(this.mailService.mails[i])
      i = i + 1
    }
  }

  reccordRepliedMail(e: any){
    if(e.data != null){
      this.replyString = this.replyString + e.data;
    } else{
      this.replyString = this.replyString.slice(0, -1);
    }
    if(this.replyString.includes('OTP') || this.replyString.includes('Otp') || this.replyString.includes('otp') || this.replyString.includes('982546')){
      this.linkClicked();
    }
  }
}
