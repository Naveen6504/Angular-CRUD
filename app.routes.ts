import { Routes } from '@angular/router';
import { BookcreateComponent } from './bookcreate/bookcreate.component';
import { BooklistComponent } from './booklist/booklist.component';
import { BookeditComponent } from './bookedit/bookedit.component';
import { BookdetailsComponent } from './bookdetails/bookdetails.component';



export const routes: Routes = [
    {path:"new",component:BookcreateComponent},
    {path:"list",component:BooklistComponent},
    {path:"edit/:id",component:BookeditComponent},
    {path:"details/:id",component:BookdetailsComponent},
    {path:"",component:BooklistComponent}

];
