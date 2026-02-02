import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MailService } from '../mail.service';

@Component({
  selector: 'app-video-page.html',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './video-page.html.component.html',
  styleUrl: '../resources/resources.component.css'
})
export class VideoPageHtmlComponent implements OnInit{

  videoData:any;

  constructor(private mailService: MailService){}

  ngOnInit(): void {
    this.videoData = this.mailService.getVideoName();
    let name = this.videoData.name.split('.')[0];
    this.videoData.name = name;
  }

}
