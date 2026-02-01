/**
 * SPÉCIFICATIONS :
 * 
 * OBJECTIF : Composant parent pour afficher la liste filtrée de livres
 * 
 * 1. IMPORTS :
 *    - Component, computed, input, output depuis @angular/core
 *    - CommonModule depuis @angular/common
 *    - Book depuis models
 *    - BookItemComponent
 * 
 * 2. DECORATOR @Component :
 *    - selector: 'app-book-list'
 *    - standalone: true
 *    - imports: [CommonModule, BookItemComponent]
 * 
 * 3. PROPRIÉTÉS INPUT :
 *    - books = input.required<Book[]>() // Tous les livres
 *    - selectedCategory = input<string>('all') // Catégorie filtrée
 * 
 * 4. PROPRIÉTÉS OUTPUT :
 *    - onEditBook = output<Book>() // Remonte l'édition au parent
 *    - onDeleteBook = output<number>() // Remonte la suppression au parent
 * 
 * 5. COMPUTED SIGNAL :
 *    - filteredBooks = computed(() => {
 *        • Si selectedCategory() === 'all' : retourner tous les books()
 *        • Sinon : filtrer books() par category === selectedCategory()
 *      })
 * 
 * 6. MÉTHODES :
 *    - handleEdit(book: Book): void
 *      • Émet vers le parent : this.onEditBook.emit(book)
 *    
 *    - handleDelete(id: number): void
 *      • Émet vers le parent : this.onDeleteBook.emit(id)
 * 
 * TEMPLATE (book-list.component.html) :
 * - Afficher le titre avec le nombre de livres filtrés
 * - Condition @if pour afficher "No books" si vide
 * - Sinon, grid avec @for sur filteredBooks()
 * - Pour chaque livre : <app-book-item> avec bindings
 */

import { Component, computed, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookItemComponent } from '../book-item/book-item';
import { Book } from '../../models/book.model';
// TODO: Ajouter imports manquants

@Component({
  selector: '(app-book-list)',
  standalone: true,
  imports: [CommonModule, BookItemComponent],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css'
})
export class BookListComponent {
  // TODO: Implémenter les propriétés, computed et méthodes

  public books = input.required<Book[]>();

  public selectedCategory = input<string>('all');

  public onEditBook = output<Book>();

  public onDeleteBook = output<number>();

  public filteredBooks = computed( () => {
    if (this.selectedCategory() !== 'all') {
      return this.books().filter(b => b.category === this.selectedCategory())
    } else {
      return this.books();
    }
  })

  public handleEdit(book : Book) {
    this.onEditBook.emit(book)
  }

  public handleDelete(id : number) {
    this.onDeleteBook.emit(id);
  }


  

}
