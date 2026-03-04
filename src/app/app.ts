import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { data } from './app-mock';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']  // ✅ plural
})
export class App {
  questions = data;
  currentIndex = 0;
  selectedOption: string | null = null;
  score = signal(0);
  showScoreVal = false;

  selectAnswer(option: string) {
    this.selectedOption = option;
  }

  nextData() {
    this.checkAnswer();
    if (this.currentIndex < this.questions.length - 1) {
      this.currentIndex++;
      this.selectedOption = null;
    }
  }

  previousData() {
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.selectedOption = null;
    }
  }

  checkAnswer() {
    if (this.selectedOption === this.questions[this.currentIndex].correctAns) {
      this.score.update(v => v + 1);
    }
  }

  showScore() {
    this.checkAnswer();
    this.showScoreVal = true;
  }
}