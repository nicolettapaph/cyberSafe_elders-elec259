import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VideoPageHtmlComponent } from './video-page.html.component';

describe('VideoPageHtmlComponent', () => {
  let component: VideoPageHtmlComponent;
  let fixture: ComponentFixture<VideoPageHtmlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VideoPageHtmlComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VideoPageHtmlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
