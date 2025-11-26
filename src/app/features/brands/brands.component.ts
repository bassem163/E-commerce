import { Component, inject, OnInit } from '@angular/core';
import { BrandsService } from '../../core/services/brands/brands.service';
import { Brand } from '../../core/models/brand.interface';

@Component({
  selector: 'app-brands',
  imports: [],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.css'
})
export class BrandsComponent implements OnInit {
  private readonly brandsService = inject(BrandsService);

  brandsList: Brand[] = [];

  ngOnInit(): void {
    this.getAllBrandsData();
  }

  getAllBrandsData(): void{
    this.brandsService.getAllBrands().subscribe({
      next:(res)=>{
        this.brandsList = res.data;
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }

}
