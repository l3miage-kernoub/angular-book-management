/**
 * SPÉCIFICATIONS :
 * - Créer une interface Book avec les propriétés suivantes :
 *   • id: number
 *   • title: string
 *   • author: string
 *   • category: string (ex: "Programming", "Fiction", "History")
 *   • price: number
 *   • quantity: number (stock disponible)
 *   • isbn: string
 */

// TODO: Définir l'interface Book ici

export interface Book {
    id : number,
    title : string,
    author : string,
    category : string,
    price : number,
    quantity : number,
    isbn : string
}
