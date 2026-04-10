import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Sevice } from '../sevice';

@Component({
  selector: 'app-productdetails',
  imports: [CommonModule],
  templateUrl: './productdetails.html',
  styleUrl: './productdetails.css',
})
export class ProductDetails implements OnInit {

  product: any;
  id: number = 0;
  message: string = '';
  loading: boolean = true;
  error: string = '';
  debugInfo: string = '';
  allProducts: any[] = [];

  constructor(private api: Sevice, private cdr: ChangeDetectorRef, private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.debugInfo = 'Component initialized';
    this.id = +this.route.snapshot.params['id']; // Convert to number
    console.log('Product ID from route:', this.id);

    if (this.id) {
      this.loadAllProducts();
    } else {
      this.error = 'Invalid product ID.';
      this.loading = false;
      this.debugInfo = 'No valid ID provided';
    }
  }

  loadAllProducts(): void {
    this.loading = true;
    this.error = '';
    this.debugInfo = 'Loading all products to find specific car...';
    console.log('Loading all products to find car with ID:', this.id);

    this.api.getproduct().subscribe({
      next: (data: any) => {
        console.log('All products loaded successfully:', data);
        this.allProducts = data;
        this.findProductById();
        this.loading = false;
        this.debugInfo = 'Products loaded, searching for specific car...';
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        console.error('Error loading products:', err);
        this.loading = false;
        this.debugInfo = `Error: ${err.message || JSON.stringify(err)}`;
        this.error = 'Failed to load product details. Please try again.';
        this.cdr.detectChanges();
      }
    });
  }

  findProductById(): void {
    this.product = this.allProducts.find(car => car.id === this.id);
    if (!this.product) {
      this.error = 'Car not found.';
      this.debugInfo = `Car with ID ${this.id} not found in the data.`;
    } else {
      this.debugInfo = `Car found: ${this.product.title}`;
    }
  }

  buyNow(): void {
    this.message = `Thank you for buying ${this.product?.title || 'this product'}!`;
  }

  retry(): void {
    this.loadAllProducts();
  }

  goBack(): void {
    this.router.navigate(['/product']);
  }

  onImageError(event: Event): void {
    const image = event.target as HTMLImageElement;
    if (!image) return;

    const fallbackName = this.product?.title ? encodeURIComponent(this.product.title) : 'Car';
    image.src = `https://via.placeholder.com/600x400?text=${fallbackName}`;
  }
}
