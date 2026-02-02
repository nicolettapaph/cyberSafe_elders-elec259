import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Subscription, interval } from 'rxjs';

@Component({
  selector: 'app-quiz',
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.css']
})
export class QuizComponent implements OnInit {
  readonly TIMER_DURATION: number = 30; // Timer duration in seconds
  showWarning: boolean = false;
  isQuizStarted: boolean = false;
  isQuizEnded: boolean = false;
  questionsList: any[] = [];
  currentQuestionNo: number = 0;
  remainingTime: number = this.TIMER_DURATION;
  timer = interval(1000);
  subscription: Subscription | null = null;
  correctAnswerCount: number = 0;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadQuestions();
  }

  loadQuestions() {
    this.http.get("assets/questions.json").subscribe((res: any) => {
      this.questionsList = res;
    });
  }

  showWarningPopup() {
    this.showWarning = true;
  }

  start() {
    this.cleanupTimer(); // Stop any running timer
    this.resetQuizState(); // Reset all quiz-related states
  }

  startQuiz() {
    this.showWarning = false;
    this.isQuizStarted = true;
    this.isQuizEnded = false;
    this.currentQuestionNo = 0; // Reset to the first question
    this.correctAnswerCount = 0; // Reset correct answer count
    this.remainingTime = this.TIMER_DURATION; // Reset timer
  
    // Reset the selection states for all questions and their options
    this.questionsList.forEach(question => {
      question.options.forEach((option: any) => {
        option.isSelected = false; // Clear previous selections
      });
    });
  
    this.resetTimer(); // Start/reset the timer
  }  

  finish() {
    this.cleanupTimer(); // Stop the timer
    this.isQuizStarted = false;
    this.isQuizEnded = true; // Mark quiz as ended
  }

  quit() {
    this.cleanupTimer(); // Stop the timer
    this.resetQuizState(); // Reset all quiz-related states
  }

  exit() {
    this.quit(); // Similar to quit, reset everything
  }

  nextQuestion() {
    if (this.currentQuestionNo < this.questionsList.length - 1) {
      this.currentQuestionNo++;
      this.resetTimer(); // Reset the timer for the next question
    } else {
      this.finish(); // If no more questions, finish the quiz
    }
  }

  selectOption(option: any) {
    if (option.isCorrect) {
      this.correctAnswerCount++;
    }
    option.isSelected = true;
  }

  isOptionSelected(options: any) {
    return options.some((m: any) => m.isSelected);
  }

  resetTimer() {
    this.cleanupTimer(); 
    this.remainingTime = this.TIMER_DURATION; 
    this.subscription = this.timer.subscribe(() => {
      if (this.remainingTime > 0) {
        this.remainingTime--;
      } else {
        this.nextQuestion(); 
      }
    });
  }

  cleanupTimer() {
    if (this.subscription) {
      this.subscription.unsubscribe();
      this.subscription = null;
    }
  }

  resetQuizState() {
    this.isQuizStarted = false;
    this.isQuizEnded = false;
    this.showWarning = false;
    this.currentQuestionNo = 0;
    this.correctAnswerCount = 0;
    this.remainingTime = this.TIMER_DURATION;
  }
}