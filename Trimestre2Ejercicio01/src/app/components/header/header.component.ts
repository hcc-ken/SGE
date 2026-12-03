import { Component, OnInit } from '@angular/core';
import {IonHeader, IonToolbar} from "@ionic/angular";

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
    imports: [
        IonHeader,
        IonToolbar
    ],
})
export class HeaderComponent implements OnInit {
  constructor() {}

  ngOnInit() {}
}
