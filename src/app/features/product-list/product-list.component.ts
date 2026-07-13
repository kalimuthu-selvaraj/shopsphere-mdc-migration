import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { forkJoin } from 'rxjs';
import { ProductService } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { Product } from '../../core/models/product.model';

type SortOption = 'default' | 'price-asc' | 'price-desc' | 'rating-desc';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss'],
})
export class ProductListComponent implements OnInit {
  loading = true;
  error = false;

  allProducts: Product[] = [];
  filteredProducts: Product[] = [];
  categories: string[] = [];

  selectedCategory = 'all';
  searchTerm = '';
  sortBy: SortOption = 'default';

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loading = true;
    forkJoin({
      products: this.productService.getAll(),
      categories: this.productService.getCategories(),
    }).subscribe({
      next: ({ products, categories }) => {
        this.allProducts = products;
        this.categories = categories;
        this.applyFilters();
        this.loading = false;
      },
      error: () => {
        this.error = true;
        this.loading = false;
      },
    });
  }

  applyFilters(): void {
    let result = [...this.allProducts];

    if (this.selectedCategory !== 'all') {
      result = result.filter((p) => p.category === this.selectedCategory);
    }

    if (this.searchTerm.trim()) {
      const term = this.searchTerm.trim().toLowerCase();
      result = result.filter((p) => p.title.toLowerCase().includes(term));
    }

    switch (this.sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        result.sort((a, b) => b.rating.rate - a.rating.rate);
        break;
      default:
        break;
    }

    this.filteredProducts = result;
  }

  onCategoryChange(category: string): void {
    this.selectedCategory = category;
    this.applyFilters();
  }

  onSearchChange(term: string): void {
    this.searchTerm = term;
    this.applyFilters();
  }

  onSortChange(sort: SortOption): void {
    this.sortBy = sort;
    this.applyFilters();
  }

  addToCart(product: Product, event: Event): void {
    event.stopPropagation();
    event.preventDefault();
    this.cartService.add(product, 1);
    this.snackBar.open(`${product.title} added to cart`, 'View cart', {
      duration: 3000,
    });
  }
}
