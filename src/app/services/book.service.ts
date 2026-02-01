/**
 * SPÉCIFICATIONS :
 * 
 * 1. IMPORTS REQUIS :
 *    - Injectable, signal depuis @angular/core
 *    - Book depuis models
 *    - BOOKS_CSV depuis data
 * 
 * 2. SERVICE INJECTABLE (providedIn: 'root')
 * 
 * 3. PROPRIÉTÉS PRIVÉES :
 *    - books: signal<Book[]> pour stocker les livres
 * 
 * 4. CONSTRUCTOR :
 *    - Appeler loadBooksFromCSV() pour initialiser les données
 * 
 * 5. MÉTHODE PRIVÉE loadBooksFromCSV() :
 *    - Parser le CSV en utilisant split('\n') pour les lignes
 *    - Split(',') pour séparer les colonnes
 *    - Convertir les types (parseInt pour id/quantity, parseFloat pour price)
 *    - Stocker dans le signal books avec books.set()
 * 
 * 6. MÉTHODES PUBLIQUES À IMPLÉMENTER :
 *    - getBooks(): retourne books.asReadonly()
 *    - addBook(book: Omit<Book, 'id'>): ajoute un livre (générer un nouvel id)
 *    - updateBook(book: Book): met à jour un livre existant
 *    - deleteBook(id: number): supprime un livre
 *    - getCategories(): string[] - retourne les catégories uniques
 * 
 * ASTUCE :
 * - Utilisez books.update() pour modifier le tableau
 * - Pour les catégories uniques : new Set() puis spread operator [...]
 */

import { Injectable, signal } from '@angular/core';
import { Book } from '../models/book.model';
import { BOOKS_CSV } from '../data/books.data';
// TODO: Ajouter les imports manquants

@Injectable({
  providedIn: 'root'
})
export class BookService {
  // TODO: Implémenter le service selon les spécifications

  private books = signal<Book[]>([]);

  constructor() {
    this.loadBooksFromCSV()
  }

  private loadBooksFromCSV() {
    const L = BOOKS_CSV.split("\n").slice(1).map(book => {
      const [ID, TITLE, AUTHOR, CATEGORY, PRICE, QUANTITY, ISBN] = book.split(",")

      return {
        id : Number(ID),
        title : TITLE,
        author : AUTHOR,
        category : CATEGORY as any,
        price : Number(PRICE),
        quantity : Number(QUANTITY),
        isbn : ISBN
      }
  })
  this.books.set(L);
  }

  public getBooks() {
    return this.books.asReadonly();
  }

  public addBook(book : Book) {
    this.books.update(books => ([...books, book]))
  }

  public updateBook(book : Book) {
    this.books.update(books => books.map(b => {
      if(b.id === book.id) {
        b = book;
      }
      return b;
    }))
  }
  
  public deleteBook(id : number) {
    this.books.update(books => books.filter(b => b.id != id))
  }

  getCategories(): string[] {
    const categories = this.books().map(b => b.category)
    return [...new Set(categories)]
  }

}
