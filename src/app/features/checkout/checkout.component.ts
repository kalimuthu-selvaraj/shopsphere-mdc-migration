import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Observable } from 'rxjs';
import { CartService } from '../../core/services/cart.service';
import { CartItem } from '../../core/models/cart-item.model';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss'],
})
export class CheckoutComponent implements OnInit {
  items$: Observable<CartItem[]> = this.cartService.items$;
  subtotal$: Observable<number> = this.cartService.subtotal$;

  shippingForm!: FormGroup;
  paymentForm!: FormGroup;
  placingOrder = false;
  orderPlaced = false;
  orderNumber = '';

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.shippingForm = this.fb.group({
      fullName: ['', Validators.required],
      address: ['', Validators.required],
      city: ['', Validators.required],
      postalCode: ['', Validators.required],
    });

    this.paymentForm = this.fb.group({
      cardName: ['', Validators.required],
      cardNumber: [
        '',
        [Validators.required, Validators.pattern(/^\d{16}$/)],
      ],
      expiry: ['', [Validators.required, Validators.pattern(/^\d{2}\/\d{2}$/)]],
      cvv: ['', [Validators.required, Validators.pattern(/^\d{3,4}$/)]],
    });
  }

  placeOrder(): void {
    if (this.shippingForm.invalid || this.paymentForm.invalid) {
      this.snackBar.open('Please complete all required fields', 'Dismiss', {
        duration: 3000,
      });
      return;
    }

    this.placingOrder = true;

    // Simulated order placement — swap for a real POST to your orders API.
    setTimeout(() => {
      this.orderNumber = 'SS-' + Math.floor(100000 + Math.random() * 900000);
      this.orderPlaced = true;
      this.placingOrder = false;
      this.cartService.clear();
    }, 900);
  }

  backToShop(): void {
    this.router.navigate(['/products']);
  }
}
