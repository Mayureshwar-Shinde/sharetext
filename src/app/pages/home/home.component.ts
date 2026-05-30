import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TextService } from '../../services/text.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements AfterViewInit {
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private textService: TextService
  ) {}

  @ViewChild('codeInput') codeInput!: ElementRef<HTMLInputElement>;
  
  ngAfterViewInit() {
    this.codeInput.nativeElement.focus();
  }

  ngOnInit() {
    this.route.params.subscribe(params => {
      const hash = params['hash'];
      if(hash) {
        this.textService.getText(hash).subscribe({
          next: text => {
            this.showAlertMsg = false;
            this.textField = text.text;
            this.showGo = false;
            this.showCopyText = true;
            this.showCopyUrl = true;
            this.showShare = false;
          },
          error: err => {
            this.showAlert("Invalid or Expired code!", "failure", 0);
            this.disableCode = false;
            this.disableGo = false;
            console.error('Failed to load text', err)
          }
        })
        this.codeField = hash;
        this.handleCodeChange();
        this.disableGo = true;
        this.disableCode = true;
      }
    });
  }

  title = 'sharetext';
  textField = "";
  codeField = "";
  alertMessage = "";
  alertType = "success";

  disableCode = false;
  disableGo = true;
  disableShare = true;
  disableReset = true;
  disableText = false;

  showAlertMsg = false;
  showCopyText = false;
  showCopyUrl = false;
  showGo = true;
  showShare = true;

  goToHash() {
    this.router.navigate([this.codeField]);
  }

  reset() {
    this.textField = "";
    this.codeField = "";
    this.disableReset = true;
    this.disableCode = false;
    this.disableText = false;
    this.showGo = true;
    this.disableGo = true;
    this.disableShare = true;
    this.router.navigate(["/"]);
  }

  handleTextChange() {
    if(this.textField != "") {
      this.disableShare = false;
      this.disableReset = false;
      this.disableCode = true;
    } else {
      this.reset();
    }
  }

  handleCodeChange() {
    if(this.codeField != "") {
      this.disableReset = false;
      this.disableGo = false;
      this.disableText = true;
    } else {
      this.reset();
    }
  }

  showAlert(msg: string, type: string, time: number) {
    this.alertMessage = msg;
    this.alertType = type;
    this.showAlertMsg = true;
    if(time != 0) {
      setTimeout(() => {
        this.showAlertMsg = false;
      }, time);
    }
  }

  copyTextToClipboard() {
    this.showAlertMsg = false;
    navigator.clipboard.writeText(this.textField).then(() => {
      this.showAlert("Text copied to clipboard!", "success", 1000);
    });
  }

  copyUrlToClipboard() {
    this.showAlertMsg = false;
    navigator.clipboard.writeText(window.location.href).then(() => {
      this.showAlert("URL copied to clipboard!", "success", 1000);
    });
  }

  shareText() {
    this.textService.addText({ text: this.textField }).subscribe({
      next: savedText => {
        this.showAlert("Text shared successfully!", "success", 0);
        setTimeout(() => {
          this.router.navigate([savedText.hash]);
        }, 1000);
      },
      error: err => {
        this.showAlert("Error while saving text!", "failure", 0);
        console.error('Failed to load text', err)
      }
    });
  }
}
