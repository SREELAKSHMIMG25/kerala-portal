import { Component } from '@angular/core';
import { Products } from '../products/products';
import { Card } from '../card/card';
import { ProductCard } from '../product-card/product-card';

@Component({
  selector: 'app-product',
  standalone:true,
  imports:[ProductCard],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {}
