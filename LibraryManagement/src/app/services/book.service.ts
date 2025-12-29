import { Injectable } from '@angular/core';
import { Book } from '../models/book';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  private books: Book[] = [
  {
    id: 1,
    title: 'Always Pain',
    author: 'Sarah Mitchell',
    description: 'An emotional journey through pain and hope.',
    image: 'assets/books/book1.jpg',
    available: false
  },
  {
    id: 2,
    title: 'Life of Lies',
    author: 'Nathan Cole',
    description: 'A gripping life story about truth, lies, and the cost of hiding reality.',
    image: 'assets/books/book2.jpg',
    available: true
  },
  {
    id: 3,
    title: 'Broken Paths',
    author: 'Emily Carter',
    description: 'A touching life story of failure, struggle, and finding strength again.',
    image: 'assets/books/book3.jpg',
    available: true
  },
  {
    id: 4,
    title: 'Silent Tears',
    author: 'David Stone',
    description: 'A deep emotional story about unspoken pain and inner healing.',
    image: 'assets/books/book4.jpg',
    available: false
  },
  {
    id: 5,
    title: 'Rise from Ashes',
    author: 'Lucas Brown',
    description: 'An inspirational life journey of rebuilding life after total loss.',
    image: 'assets/books/book5.jpg',
    available: true
  },
  {
    id: 6,
    title: 'Behind Closed Doors',
    author: 'Olivia Reed',
    description: 'A powerful story revealing the hidden struggles behind a perfect life.',
    image: 'assets/books/book6.jpg',
    available: true
  },
  {
    id: 7,
    title: 'The Long Road',
    author: 'Michael Adams',
    description: 'A real-life inspired story of patience, sacrifice, and success.',
    image: 'assets/books/book7.jpg',
    available: false
  },
  {
    id: 8,
    title: 'Shadows of Yesterday',
    author: 'Hannah Moore',
    description: 'A life story haunted by the past and healed by forgiveness.',
    image: 'assets/books/book8.jpg',
    available: true
  },
  {
    id: 9,
    title: 'Unwritten Destiny',
    author: 'Daniel King',
    description: 'A motivational story proving destiny can be rewritten.',
    image: 'assets/books/book9.jpg',
    available: true
  },
  {
    id: 10,
    title: 'Scars That Shine',
    author: 'Sophia Wilson',
    description: 'A life story where scars become symbols of strength.',
    image: 'assets/books/book10.jpg',
    available: true
  },
  {
    id: 11,
    title: 'Lost but Found',
    author: 'Chris Nolan',
    description: 'A journey of self-discovery after losing everything.',
    image: 'assets/books/book11.jpg',
    available: false
  },
  {
    id: 12,
    title: 'Steps of Hope',
    author: 'Rachel Green',
    description: 'A heart-touching story about small steps leading to big changes.',
    image: 'assets/books/book12.jpg',
    available: true
  },
  {
    id: 13,
    title: 'The Turning Point',
    author: 'Andrew Scott',
    description: 'A powerful life story where one decision changes everything.',
    image: 'assets/books/book13.jpg',
    available: true
  },
  {
    id: 14,
    title: 'Echoes of Life',
    author: 'Laura White',
    description: 'An emotional reflection on memories, love, and loss.',
    image: 'assets/books/book14.jpg',
    available: false
  },
  {
    id: 15,
    title: 'Beyond the Struggle',
    author: 'Kevin Brooks',
    description: 'An inspiring life journey beyond pain, fear, and struggle.',
    image: 'assets/books/book15.jpg',
    available: true
  },
    {
    id: 16,
    title: 'Life of Courage',
    author: 'James Walker',
    description: 'A real-life journey of courage and self-belief.',
    image: 'assets/books/book1.jpg',
    available: true
  },
];


  getBooks(): Book[] {
    return this.books;
  }

  addBook(book: Book) {
    book.id = new Date().getTime();
    this.books.push(book);
  }

  updateBook(updatedBook: Book) {
    const index = this.books.findIndex(b => b.id === updatedBook.id);
    if (index !== -1) {
      this.books[index] = updatedBook;
    }
  }

  deleteBook(id: number) {
    this.books = this.books.filter(book => book.id !== id);
  }


getTotalBooksCount(): number {
  return this.books.length;
}

getAvailableBooksCount(): number {
  return this.books.filter(book => book.available).length;
}

getTakenBooksCount(): number {
  return this.books.filter(book => !book.available).length;
}

getReturnedBooksCount(): number {
  // dummy logic – available books as returned
  return this.getAvailableBooksCount();
}


}
  