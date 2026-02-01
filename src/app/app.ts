/**
 * SPÉCIFICATIONS :
 * 
 * OBJECTIF : Composant racine orchestrant tous les autres
 * 
 * 1. IMPORTS :
 *    - Component, inject, signal depuis @angular/core
 *    - CommonModule depuis @angular/common
 *    - BookService
 *    - Tous les composants créés
 *    - Book depuis models
 * 
 * 2. DECORATOR @Component :
 *    - selector: 'app-root'
 *    - standalone: true
 *    - imports: [CommonModule, BookFilterComponent, BookListComponent, BookFormComponent]
 * 
 * 3. PROPRIÉTÉS :
 *    - bookService = inject(BookService) // Injection du service
 *    - books = this.bookService.getBooks() // Signal readonly des livres
 *    - categories = signal<string[]>([]) // Catégories disponibles
 *    - selectedCategory = signal<string>('all') // Catégorie actuellement filtrée
 *    - showForm = signal<boolean>(false) // Afficher/masquer le formulaire
 *    - bookToEdit = signal<Book | null>(null) // Livre en cours d'édition (null si ajout)
 * 
 * 4. CONSTRUCTOR :
 *    - Initialiser categories avec this.bookService.getCategories()
 *    - this.categories.set(this.bookService.getCategories())
 * 
 * 5. MÉTHODES :
 * 
 *    - onCategoryChange(category: string): void
 *      • Appelée quand le filtre change
 *      • this.selectedCategory.set(category)
 * 
 *    - showAddForm(): void
 *      • Appelée pour afficher le formulaire d'ajout
 *      • this.bookToEdit.set(null)
 *      • this.showForm.set(true)
 * 
 *    - handleEdit(book: Book): void
 *      • Appelée quand on clique sur Edit dans book-item
 *      • this.bookToEdit.set(book)
 *      • this.showForm.set(true)
 * 
 *    - handleSave(book: Book): void
 *      • Appelée quand le formulaire est soumis
 *      • Si book.id existe : this.bookService.updateBook(book)
 *      • Sinon : this.bookService.addBook(book)
 *      • this.showForm.set(false)
 *      • Rafraîchir les catégories : this.categories.set(this.bookService.getCategories())
 * 
 *    - handleDelete(id: number): void
 *      • Appelée quand on supprime un livre
 *      • this.bookService.deleteBook(id)
 * 
 *    - handleCancel(): void
 *      • Appelée quand on annule le formulaire
 *      • this.showForm.set(false)
 *      • this.bookToEdit.set(null)
 * 
 * TEMPLATE (app.component.html) :
 * - Header avec titre et bouton "Add New Book" (click)="showAddForm()"
 * - Aside avec <app-book-filter>
 *   • [categories]="categories()"
 *   • [(selectedCategory)]="selectedCategory" (two-way binding avec model)
 * - Section contenu :
 *   • @if (showForm()) afficher <app-book-form>
 *   • <app-book-list> toujours visible
 */

import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookService } from './services/book.service';
import { BookFilterComponent } from './components/book-filter/book-filter';
import { BookFormComponent } from './components/book-form/book-form';
import { BookItemComponent } from './components/book-item/book-item';
import { BookListComponent } from './components/book-list/book-list';
import { Book } from './models/book.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,BookFilterComponent, BookListComponent, BookFormComponent
    // TODO: Ajouter les composants dans imports
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // TODO: Implémenter toutes les propriétés et méthodes

  public bookService = inject(BookService);

  books = this.bookService.getBooks()

  categories = signal<string[]>([])

  selectedCategory = signal<string>('all')

  showForm = signal<boolean>(false);

  bookToEdit = signal<Book | null>(null);
  
  constructor() {
    // TODO: Initialiser les catégories
    this.categories.set(this.bookService.getCategories())
  }

  public onCategoryChange(category : string) {
    this.selectedCategory.set(category);
  }

  public showAddForm() {
    this.bookToEdit.set(null);
    this.showForm.set(true);
  }

  handleEdit(book: Book): void {
  this.bookToEdit.set(book);
  this.showForm.set(true);
}

handleSave(book: Book): void {
  if (book.id) {
    this.bookService.updateBook(book);
  } else {
    this.bookService.addBook(book);
  }
  this.showForm.set(false);
  this.categories.set(this.bookService.getCategories());
}

handleDelete(id: number): void {
  this.bookService.deleteBook(id);
}

handleCancel(): void {
  this.showForm.set(false);
  this.bookToEdit.set(null);
}


}
