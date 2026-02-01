import { Component, input, output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book-form.html',
  styleUrl: './book-form.css'
})
export class BookFormComponent implements OnInit {
  // Propriétés input/output
  bookToEdit = input<Book | null>(null);
  onSave = output<Book>();
  onCancel = output<void>();
  
  // Données du formulaire
  formData: Partial<Book> = {
    title: '',
    author: '',
    category: '',
    price: 0,
    quantity: 0,
    isbn: ''
  };

  ngOnInit(): void {
    if (this.bookToEdit()) {
      this.formData = { ...this.bookToEdit()! };
    }
  }

  onPriceChange(newPrice: number): void {
    console.log('Price changed to:', newPrice);
    
    // Validation optionnelle : pas de prix négatif
    if (newPrice < 0) {
      this.formData.price = 0;
    }
  }

  onQuantityChange(newQuantity: number): void {
    console.log('Quantity changed to:', newQuantity);
    
    // Validation : si < 0, forcer à 0
    if (newQuantity < 0) {
      this.formData.quantity = 0;
    }
  }

  saveBook(): void {
    if (this.isFormValid()) {
      this.onSave.emit(this.formData as Book);
      this.resetForm();
    }
  }

  cancel(): void {
    this.resetForm();
    this.onCancel.emit();
  }

  private isFormValid(): boolean {
    return !!(
      this.formData.title &&
      this.formData.author &&
      this.formData.category &&
      this.formData.isbn
    );
  }

  private resetForm(): void {
    this.formData = {
      title: '',
      author: '',
      category: '',
      price: 0,
      quantity: 0,
      isbn: ''
    };
  }
}
