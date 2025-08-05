import { Component } from '@angular/core';
import { BookService } from '../book.service';
import { RouterLink } from '@angular/router';
import { Book } from '../book';

@Component({
  selector: 'app-booklist',
  imports: [RouterLink],
  templateUrl: './booklist.component.html',
  styleUrl: './booklist.component.css',
  providers:[BookService]
})
export class BooklistComponent {
  constructor(private bookserviceobj:BookService)
  {
    this.getdata();
  }

  booksar:Book[] = [];
  getdata(){
    this.bookserviceobj.selectall().subscribe({
      next:(response)=>{this.booksar = response;},
      error:(errmsg)=>{console.log(errmsg);}
    });
  }
}
