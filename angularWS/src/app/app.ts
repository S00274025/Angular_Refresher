import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { AuthCustomService } from './core/auth/auth-custom.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
})
export class AppComponent {
  protected auth = inject(AuthCustomService);
  title() {
    return 'Angular Refresher';
  }
}