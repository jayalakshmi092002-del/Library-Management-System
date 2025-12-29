import { Component, OnInit } from '@angular/core';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book';


@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css']
})
export class UserDashboardComponent {

 searchText = '';

  books: Book[] = [
    {
      id: 1,
      title: 'Success',
      author: 'John Maxwell',
      description: 'A life changing book about growth and mindset.',
      image: 'assets/books/book1.jpg',
      available: true
    },
    {
      id: 2,
      title: 'Devil Diary',
      author: 'Sarah Brown',
      description: 'A deep psychological life story.',
      image: 'assets/books/book2.jpg',
      available: true
    },
    {
      id: 3,
      title: 'Hell Fire',
      author: 'Nathan Cole',
      description: 'A dark thriller based on human choices.',
      image: 'assets/books/book3.jpg',
      available: true
    },
    {
      id: 4,
      title: 'Life of Lie',
      author: 'Lucas Brown',
      description: 'A powerful story about truth and lies.',
      image: 'assets/books/book4.jpg',
      available: false
    },
    {
      id: 5,
      title: 'Always Pain',
      author: 'Emily Carter',
      description: 'An emotional journey through pain and hope.',
      image: 'assets/books/book5.jpg',
      available: false
    }
  ];

  


 constructor(private bookService: BookService) {}

   filteredBooks() {
    return this.books.filter(book =>
      book.title.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }



  ngOnInit(): void {
    this.books = this.bookService.getBooks();
  }

  

}
