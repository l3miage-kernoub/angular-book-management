/**
 * SPÉCIFICATIONS :
 * 
 * OBJECTIF : Composant enfant pour afficher UN livre avec actions Edit/Delete
 * 
 * 1. IMPORTS :
 *    - Component, input, output depuis @angular/core
 *    - CommonModule depuis @angular/common
 *    - Book depuis models
 * 
 * 2. DECORATOR @Component :
 *    - selector: 'app-book-item'
 *    - standalone: true
 *    - imports: [CommonModule]
 * 
 * 3. PROPRIÉTÉS :
 *    - book = input.required<Book>() // Livre à afficher (vient du parent)
 *    - onEdit = output<Book>() // Émission vers le parent pour éditer
 *    - onDelete = output<number>() // Émission vers le parent pour supprimer (id)
 * 
 * 4. MÉTHODES :
 *    - editBook(): void
 *      • Émet le livre via this.onEdit.emit(this.book())
 *    
 *    - deleteBook(): void
 *      • Afficher une confirmation avec confirm()
 *      • Si confirmé, émet l'id via this.onDelete.emit(this.book().id)
 * 
 * TEMPLATE (book-item.component.html) :
 * - Carte avec les infos du livre (titre, auteur, ISBN, prix, quantité)
 * - Badge pour la catégorie
 * - Bouton Edit : (click)="editBook()"
 * - Bouton Delete : (click)="deleteBook()"
 * - Utiliser le pipe currency:'EUR' pour le prix
 */

import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Book } from '../../models/book.model';

// TODO: Ajouter imports manquants

@Component({
  selector: 'app-book-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-item.html',
  styleUrl: './book-item.css'
})
export class BookItemComponent {
  // TODO: Implémenter les propriétés et méthodes

  public book = input.required<Book>();

  public onEdit = output<Book>();

  public onDelete = output<number>();

  public editBook() {
    this.onEdit.emit(this.book())
  }

  public deleteBook() {
    this.onDelete.emit(this.book().id)
  }

  

}
