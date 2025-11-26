import { Component, computed, inject, Input, PLATFORM_ID, Signal, } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/auth/services/auth.service';
import { CartService } from '../../../features/cart/services/cart.service';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {

  private readonly authService = inject(AuthService)
  private readonly cartService = inject(CartService)
  private readonly id = inject(PLATFORM_ID)

  @Input({ required: true }) isLogin!: Boolean;

  count: Signal<number> = computed(() => this.cartService.countNumber());

  ngOnInit(): void {

    if (isPlatformBrowser(this.id)) {
      this.getAllDataCart();

    }
  }

  getAllDataCart(): void {
    this.cartService.getLoggedUserCart().subscribe({
      next: (res) => {
        this.cartService.countNumber.set(res.numOfCartItems);
      }
    })
  }

  signOut(): void {
    this.authService.logOut();
  }
}


