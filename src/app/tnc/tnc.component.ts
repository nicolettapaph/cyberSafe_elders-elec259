import { Component } from '@angular/core';
import { MailService } from '../mail.service';

@Component({
  selector: 'app-tnc',
  standalone: true,
  imports: [],
  templateUrl: './tnc.component.html',
  styleUrl: './tnc.component.css'
})
export class TncComponent {

  constructor(private mailService: MailService){}

  closeDialog(){
    this.mailService.recordDialogClose('tnc');
  }
}
