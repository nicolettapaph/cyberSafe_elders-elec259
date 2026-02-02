import { Component, Input, OnInit } from '@angular/core';
import { MailService } from '../mail.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent{

  @Input() type = '';

  constructor(private mailService: MailService){}

  componentClose(){
    this.mailService.recordDialogClose('link')
  }
}
