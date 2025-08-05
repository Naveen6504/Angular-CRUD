import { Component } from '@angular/core';
import { BookService } from '../book.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Book } from '../book';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bookdetails',
  imports: [RouterLink],
  templateUrl: './bookdetails.component.html',
  styleUrl: './bookdetails.component.css',
  providers:[BookService]
})
export class BookdetailsComponent {
  bookid:number=0;
  constructor(private bookserobj:BookService,
              private routerobj:Router,
              private actviteroutobj:ActivatedRoute
              
  ){
    this.bookid= this.actviteroutobj.snapshot.params["id"];
    this.getdata();
  }
  bookobj =new Book("","","",0);
getdata(){
this.bookserobj.selectbyid(this.bookid).subscribe({
  next:(response)=>{this.bookobj=response;},
  error:(error)=>{console.log(error);}
});
}
removedata(){
  let choice=confirm("Are you Sure")
  if(choice){
    this.bookserobj.removebook(this.bookid).subscribe({
      next:(response)=>{this.routerobj.navigateByUrl("/");},
      error:(error)=>{console.log(error);}
    });
  }
}
}
