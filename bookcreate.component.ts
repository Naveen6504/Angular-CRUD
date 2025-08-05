import { Component } from '@angular/core';
import { Book } from '../book';
import { BookService } from '../book.service';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bookcreate',
  imports: [FormsModule,RouterLink],
  templateUrl: './bookcreate.component.html',
  styleUrl: './bookcreate.component.css',
  providers:[BookService]
})
export class BookcreateComponent {
  bookobj = new Book("","","",0);
  constructor(private bookserviceobj:BookService, private routerobj:Router)
  {

  }
  savedata(){
    this.bookserviceobj.insertbook(this.bookobj).subscribe({
      next:(response)=>{this.routerobj.navigateByUrl("/");},
      error:(error)=>{console.log(error);}
    });
  }
}
