import { Component } from '@angular/core';
import { BookService } from '../../../services/book.service';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { BookPopupComponent } from '../../book-popup/book-popup.component';

@Component({
  selector: 'app-user-view-book',
  templateUrl: './user-view-book.component.html',
  styleUrl: './user-view-book.component.css'
})
export class UserViewBookComponent {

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



}
