import { Component, inject, OnInit, Pipe } from '@angular/core';
import { CartService } from './services/cart.service';
import { Cart } from './models/cart.interface';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit {

  private readonly cartService = inject(CartService);

  cartDetails: Cart = {} as Cart;

  ngOnInit(): void {
    this.getLoggedUserData();
  }

  getLoggedUserData(): void {
    this.cartService.getLoggedUserCart().subscribe({
      next: (res) => {
        console.log(res.data);
        this.cartDetails = res.data;
      },

      error: (err) => {
        console.log(err);
      }
    })
  }

  removeItem(id: string): void {
    this.cartService.removeCartItem(id).subscribe({
      next: (res) => {
        console.log(res);
        this.cartService.countNumber.set(res.numOfCartItems);
        this.getLoggedUserData();
      },

      error: (err) => {
        console.log(err);
      }
    })
  }

  updateCount(id: string, count: number): void {
    this.cartService.updateCartItemCount(id, count).subscribe({
      next: (res) => {
        console.log(res);
        this.getLoggedUserData();
      },
      error: (err) => {
        console.log(err);
      }
    })
  }
}
