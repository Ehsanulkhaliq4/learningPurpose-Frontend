import { Component } from '@angular/core';
import { BookService } from '../../../services/book.service';
import { MatDialog } from '@angular/material/dialog';
import { BookPopupComponent } from '../../book-popup/book-popup.component';
import Swal from 'sweetalert2';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-view-books',
  templateUrl: './view-books.component.html',
  styleUrl: './view-books.component.css'
})
export class ViewBooksComponent {

  books: any[] = [];
  loading = true;

  constructor(private bookService:BookService,
    public dialog: MatDialog,
    public _snack:MatSnackBar
  ){}

  ngOnInit(){
    this.getAllBook();
  }

 openpopup(bookId:number){
  this.dialog.open(BookPopupComponent,{
    data : {id : bookId }
  })
 }


  getAllBook(){
    this.bookService.getAllFiles().subscribe({
      next: (response: any[]) => {
        this.books = response.map(book => ({
          ...book,
          processedImage: 'data:image/jpeg;base64,' + book.bookPicture
        }));
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  downloadFile(fileId: number, title = 'Learning-Purpose-Book'): void {
    this.bookService.downloadFile(fileId).subscribe(response => {
      const header = response.headers.get('Content-Disposition');
      const suggested = header?.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/)?.[1];
      const contentType = response.headers.get('Content-Type') ?? 'application/pdf';
      const blob = new Blob([response.body], { type: contentType });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = suggested?.replace(/['"]/g, '') || `${title}.pdf`;
      link.click();
      window.URL.revokeObjectURL(url);
    });
  }

  deleteBook(bookId){
    Swal.fire({
      icon:'warning',
      showCancelButton:true,
      confirmButtonText:'Delete',
      title:'Are you sure , You want to delete this Book?'
    }).then((result)=>{
      if(result.isConfirmed){
        this.bookService.deleteBook(bookId).subscribe((data)=>{
          this._snack.open('Book Deleted !!!','',{
            duration:3000
          });
          this.books = this.books.filter((book) => book.id != bookId)
          
        },
        (error)=>{
          this._snack.open('Error in deleting Book !!!','ERROR',{
            duration:3000
          })
        });
      }
    },)
  }

}
