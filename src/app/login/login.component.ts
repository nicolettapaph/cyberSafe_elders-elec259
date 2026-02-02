import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpService } from '../http.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit{

  currentState = "signup";
  errorMessage = '';
  otpSent = false;
  OTP = ''

  constructor(private loginService: HttpService, private router: Router){}

  ngOnInit(): void {
    // this.loginService.getUsers()
  }

  signupForm = new FormGroup({
    name: new FormControl(),
    email: new FormControl(),
    password: new FormControl(),
    repass: new FormControl(),
    otp: new FormControl()
  })

  loginForm = new FormGroup({
    email: new FormControl(),
    password: new FormControl()
  })

  sanitizeData(){
    if(this.currentState == 'signup'){
      if(!this.signupForm.value.name){
        this.errorMessage = 'Enter Your Name'
        return '';
      }
      if(!this.signupForm.value.email){
        this.errorMessage = 'Enter Your Email'
        return '';
      }
      if(this.signupForm.value.email){
        let str = String(this.signupForm.value.email)
        if(!str.match(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/)){
          this.errorMessage = 'The email id is not valid'
          return '';
        }
      }
      if(!this.signupForm.value.password){
        this.errorMessage = 'Enter Your Password'
        return '';
      }
      if(this.signupForm.value.password != this.signupForm.value.repass){
        this.errorMessage = 'Password does not match'
        return '';
      }
    }else{
      if(!this.loginForm.value.email){
        this.errorMessage = 'Enter Your Email'
        return '';
      }
      if(this.loginForm.value.email){
        let str = String(this.loginForm.value.email)
        if(!str.match(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/)){
          this.errorMessage = 'The email id is not valid'
          return '';
        }
      }
      if(!this.loginForm.value.password){
        this.errorMessage = 'Enter Your Password'
        return '';
      }
    }
    this.errorMessage = ''
    return 'success'
  }

  signUpSubmit(){
    if(this.sanitizeData() == 'success'){
      let obj = {
        name: this.signupForm.value.name,
        email: this.signupForm.value.email,
        password: this.signupForm.value.password,
      }
      let res = this.loginService.signUp(obj)!;
      res.subscribe((resp:any) => {
        if(resp['status'] != 'success'){
          this.errorMessage = resp['message'] ? resp['message'] : 'There was some error while signing up. Please try again';
        }else{
          this.sendOtp();
        }
      })
    }
  }

  loginSubmit(){
    if(this.sanitizeData() == 'success'){
      let obj = {
        email: this.loginForm.value.email,
        password: this.loginForm.value.password
      }
      let res = this.loginService.login(obj);
      res.subscribe((resp: any) => {
        if(resp['status'] != 'success'){
          this.errorMessage = resp['message']
        } else{
          window.localStorage.setItem('user', this.loginForm.value.email)
          this.router.navigate(['/'])
        }
      })
    }
  }

  changeState(){
    if(this.currentState == 'signup'){this.currentState = 'login'} 
    else{this.currentState = 'signup'}
  }

  validateOTP(){
    if(this.OTP != this.signupForm.value.otp){
      this.errorMessage = 'Incorrect OTP'
    } else{
      this.router.navigate(['/vbox'])
    }
  }
  sendOtp(){
    let res = this.loginService.sendOtp(this.signupForm.value.email,this.signupForm.value.name);
    res.subscribe((resp: any) => {
      if(resp['status'] == 'success'){
        this.OTP = resp['otp']
        this.otpSent = true;
      }
    })
  }
}
