/**
 * SPÉCIFICATIONS :
 * - Créer une constante BOOKS_CSV de type string
 * - Format CSV avec header : id,title,author,category,price,quantity,isbn
 * - Ajouter au minimum 8 livres de données
 * - Inclure au moins 3 catégories différentes (Programming, Fiction, History, Business...)
 * 
 * EXEMPLE de format :
 * id,title,author,category,price,quantity,isbn
 * 1,Clean Code,Robert Martin,Programming,45.99,12,978-0132350884
 * 2,1984,George Orwell,Fiction,15.99,20,978-0451524935
 * ...
 */

// TODO: Créer la constante BOOKS_CSV avec vos données

export const BOOKS_CSV = `id,title,author,category,price,quantity,isbn
1,Clean Code,Robert C. Martin,Programming,45.99,12,978-0132350884
2,1984,George Orwell,Fiction,15.99,20,978-0451524935
3,The Pragmatic Programmer,Andrew Hunt,Programming,42.50,8,978-0201616224
4,Sapiens: A Brief History of Humankind,Yuval Noah Harari,History,18.99,15,978-0062316097
5,The Hobbit,J.R.R. Tolkien,Fiction,12.50,25,978-0547928227
6,Atomic Habits,James Clear,Business,22.00,30,978-0735211292
7,Angular Development with TypeScript,Yakov Fain,Programming,35.00,10,978-1617295348
8,Guns Germs and Steel,Jared Diamond,History,16.99,5,978-0393317558`;
