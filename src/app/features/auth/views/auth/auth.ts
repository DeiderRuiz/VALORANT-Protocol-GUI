import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ErrorToast } from '@app/shared/components/error-toast/error-toast';
import { SuccessToast } from '@app/shared/components/success-toast/success-toast';

@Component({
  selector: 'app-auth',
  imports: [RouterOutlet, ErrorToast, SuccessToast],
  templateUrl: './auth.html',
  styles: ``,
})
export default class Auth {
  http = inject(HttpClient);
  ngOnInit(): void {
    this.http.get('https://valorant-protocol-api.onrender.com/up').subscribe();
  }
}
