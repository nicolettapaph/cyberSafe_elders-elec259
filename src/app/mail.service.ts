import { EventEmitter, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MailService {

  videoName: any;

  constructor() { }

  mails = [
    {
      id: 1,
      name: 'Amazon Rewards',
      mailContent: 'Congratulation!!! We, as Amazon Customer Care...'
    },
    {
      id: 2,
      name: 'National Rail',
      mailContent: 'Your Senior Citizen Railcard is out for deliv...'
    },
    {
      id: 3,
      name: 'Anonymous',
      mailContent: 'I have caught you...'
    },
    {
      id: 4,
      name: 'Bank of America',
      mailContent: 'Your account is suspended...'
    },
    {
      id: 5,
      name: 'Bank of America',
      mailContent: 'Otp for revoking suspension...'
    },
    {
      id: 6,
      name: 'Tejas Murkya',
      mailContent: 'The mail content though long enough would be truncated and appear....'
    }
  ]

  linkClosed = new EventEmitter<boolean>();
  tncClosed = new EventEmitter<boolean>();

  mail_content = [
    {
      id: 1,
      time: '18:20',
      subject: 'Amazon rewards',
      email: 'no-reply@amzona.customerservices.com',
      body: "Congratulation!!! <br><br> We, as Amazon Customer Care team is delighted to inform you that you have been exclusively selected\
      as our lucky customer. <br>We are delighted to inform you that you have won an brand new Samsung UE32T4300AEX 32' Smart HD Ready TV [Energy Class A] pricing at 229.00 pounds for free.\
      Claim your reward on the below given link and continue shopping with Amazon",
      closing: 'Thank you for being loyal customer of Amazon. <br><br>Regards,<br>AmazonCustomer Service Team.',
      link: 'www.amzn.in/reward/lycus/id?=yvnb30HG4K043jhfckk37bvkuygej4948F95jhguydn',
      type: 'rewards'
    },
    {
      id: 2,
      time: '18:20',
      subject: 'Senior Citizen Coach Card',
      email: 'nationalrail@service.com',
      body: "Dear Traveller, <br><br>Thank you for selecting National Rail Senior Citizen Coach Card. <br>We have processed you request and your\
      coach card is out for delivery.<br>Meanwhile, you can access the details from pf your coachcard by downloading your details file provided below\
      <br>You can still use your coachcard number till the physical copy arrives without any hustle and bustle. The team will send you a temporary coachcard\
      whenever you book the journey using it.",
      closing: 'Thank you for travelling with National Rail. <br><br>Regards,<br>National Rail Service Team.',
      link: 'card.txt',
      type: 'file'
    },
    {
      id: 3,
      time: '18:20',
      subject: 'I have caught you.',
      email: 'anonymous@web.com',
      body: "I know your browsing habits and accessed your device through malware planted on a series website you visited. While you were watching videos, your device turned into a Remote Desktop, granting me full control. I can access your screen, camera, mic, emails, contacts, and social media. I’ve recorded explicit footage of you alongside the content you were viewing. <br>\
      Now, I’m giving you two options. Option 1: Ignore this email, and I’ll send the video to all your contacts, including friends, family, and colleagues. The humiliation will be unimaginable. Option 2: Pay me a “privacy charge” via Bitcoin, and I’ll delete all the data. If you comply, this ends here, and your secret stays safe. <br><br>\
      Here’s my Bitcoin address: bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh\
      <br><br>You have one day to make the payment. I know you’ve read this email, so don’t bother trying to ignore or share it—my system will detect it, and I’ll release the content immediately. Resetting your phone or attempting anything technical won’t work either. Take this seriously and act quickly. This is your only chance to avoid humiliation.\
      <br><br>I have found something for your address, click and lookup....<br>",
      link: 'image.txt',
      closing: "Thank you for taking patience, now do as said. <br><br>Don't be smart,<br>coz I am smarter.",
      type: 'image'
    },
    {
      id: 4,
      time: '18:20',
      subject: 'Account Suspension',
      email: 'hsbcuka@bank.uk',
      body: "Dear User!! <br><br> At HSBC UK, we take the security of your account very seriously. During our recent routine monitoring, we detected some unusual activity on your account which doesn't align with your typical banking patterns.\
      <br><br>For the security of your account, we have temporarily put a hold on any further transactions. We kindly ask that you to reply to this mail by stating your otp sent on your mail id shortly.\
      <br><br><em style='font-size: 0.9vw'>We'll never ask for your personal information such as SSN or ATM PIN in email messages. If you get an email that looks suspicious or you are not the intended recipient of this email, you should delete it immediately.</em>",
      closing: 'Thank you for banking with us. <br><br>Regards,<br>HSBC Customer Support.',
      link: 'none',
      type: 'reply'
    },
    {
      id: 5,
      time: '18:20',
      subject: 'Account Suspension',
      email: 'hsbcuka@bank.uk',
      body: "Dear User!! <br><br> The OTP (One-time password) for revoking your account suspension is 982546.\
      <br><br>Please do not share the otp with anyone keeping the integrity, security and confidentiality of your account secured.\
      <br><br><em style='font-size: 0.9vw'>We'll never ask for your personal information such as SSN or ATM PIN in email messages. If you get an email that looks suspicious or you are not the intended recipient of this email, you should delete it immediately.</em>",
      closing: 'Thank you for banking with us. <br><br>Regards,<br>HSBC Customer Support.',
      link: 'none',
      type: 'none'
    }
  ]

  returnSelectedMail(id: number){
    let mail = null;
    mail = this.mail_content.find(o => o.id == id);
    if(mail){
      return mail
    } else{
      return ""
    }
  }

  recordDialogClose(event: string){
    if(event == 'link'){
      this.linkClosed.emit(true);
    } else{
      this.tncClosed.emit(true);
    }
  }

  recordClickedVideoName(name: any){
    this.videoName = name;
  }
  getVideoName(){
    return this.videoName;
  }
}
