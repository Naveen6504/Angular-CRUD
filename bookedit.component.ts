import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { BookService } from '../book.service';
import { Book } from '../book';

@Component({
  selector: 'app-bookedit',
  imports: [FormsModule,RouterLink],
  templateUrl: './bookedit.component.html',
  styleUrl: './bookedit.component.css',
  providers:[BookService]
})
export class BookeditComponent {
  bkid:number = 0;
  constructor(private bookserviceobj:BookService,
              private routerobj:Router,
            private activaterouteobj:ActivatedRoute)
  {
      this.bkid = this.activaterouteobj.snapshot.params["id"];
      this.getdata();
  }

  bookobj = new Book("","","",0);
  getdata()
  {
    this.bookserviceobj.selectbyid(this.bkid).subscribe({
      next:(response)=>{this.bookobj = response; console.log(response);},
      error:(errmsg)=>{console.log(errmsg);}
    });
  }

  removedata()
  {
    let choice = confirm("Are you sure");
    if(choice)
    {
        this.bookserviceobj.removebook(this.bkid).subscribe({
        next:(response)=>{this.routerobj.navigateByUrl("/");},
        error:(errmsg)=>{console.log(errmsg);}
      });
    }
  }
}
