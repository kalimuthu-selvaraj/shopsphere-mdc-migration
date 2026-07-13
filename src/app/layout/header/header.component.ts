import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';
import { AppUser } from '../../core/models/user.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  itemCount$: Observable<number> = this.cart.itemCount$;
  currentUser$: Observable<AppUser | null> = this.auth.currentUser$;

  constructor(
    private cart: CartService,
    private auth: AuthService,
    private router: Router
  ) {}

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/products']);
  }
}
