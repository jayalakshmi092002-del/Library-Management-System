import { Component, OnInit } from '@angular/core';
import { Book } from '../models/book';
import { BookService } from '../services/book.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  books: Book[] = [];

  constructor(private bookService: BookService) {}

  // ngOnInit(): void {
  //   this.loadBooks();
  // }

  // loadBooks() {
  //   this.books = this.bookService.getBooks();
  // }

  // addBook() {
  //   const newBook: Book = {
  //     id: 0,
  //     title: 'New Book',
  //     author: 'Unknown',
  //     description: 'New book description',
  //     image: 'assets/books/book1.jpg',
  //     available: true
  //   };
  //   this.bookService.addBook(newBook);
  //   this.loadBooks();
  // }

  // editBook(book: Book) {
  //   const updatedBook = { ...book, available: !book.available };
  //   this.bookService.updateBook(updatedBook);
  //   this.loadBooks();
  // }

  // deleteBook(id: number) {
  //   this.bookService.deleteBook(id);
  //   this.loadBooks();
  // }

totalBooks = 0;
totalAvailable = 0;
totalTaken = 0;
totalReturned = 0;

ngOnInit(): void {
  this.refreshData();
}

refreshData() {
  this.books = this.bookService.getBooks();

  this.totalBooks = this.bookService.getTotalBooksCount();
  this.totalAvailable = this.bookService.getAvailableBooksCount();
  this.totalTaken = this.bookService.getTakenBooksCount();
  this.totalReturned = this.bookService.getReturnedBooksCount();
}

addBook() {
  this.bookService.addBook({
    id: 0,
    title: 'New Book',
    author: 'Unknown',
    description: 'New book description',
    image: 'assets/books/book1.jpg',
    available: true
  });
  this.refreshData();
}

editBook(book: Book) {
  const updated = { ...book, available: !book.available };
  this.bookService.updateBook(updated);
  this.refreshData();
}

deleteBook(id: number) {
  this.bookService.deleteBook(id);
  this.refreshData();
}





}
