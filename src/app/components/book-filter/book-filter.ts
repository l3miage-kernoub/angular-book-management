/**
 * SPÉCIFICATIONS :
 * 
 * OBJECTIF : Composant de filtrage par catégorie utilisant model() pour le two-way binding
 * 
 * 1. IMPORTS :
 *    - Component, input, model depuis @angular/core
 *    - CommonModule depuis @angular/common
 * 
 * 2. DECORATOR @Component :
 *    - selector: 'app-book-filter'
 *    - standalone: true
 *    - imports: [CommonModule]
 * 
 * 3. PROPRIÉTÉS :
 *    - categories = input.required<string[]>() // Liste des catégories (vient du parent)
 *    - selectedCategory = model<string>('all') // Catégorie sélectionnée (two-way binding)
 * 
 * 4. MÉTHODE :
 *    - selectCategory(category: string): void
 *      • Utiliser selectedCategory.set(category) pour changer la sélection
 * 
 * TEMPLATE (book-filter.component.html) :
 * - Afficher un bouton "All Books"
 * - Boucle @for pour afficher un bouton par catégorie
 * - Ajouter la classe CSS 'active' au bouton sélectionné
 * - (click)="selectCategory(category)" sur chaque bouton
 */

import { Component, input, model } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-book-filter',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './book-filter.html',
  styleUrl: './book-filter.css'
})
export class BookFilterComponent {
  // TODO: Implémenter les propriétés et méthodes

  public categories = input.required<string[]>();

  selectedCategories = model<string>('all');

  public selectCategory(category : string) {
    this.selectedCategories.set(category);
  }


}
