import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { PartnersComponent } from './components/partners/partners';
import { AboutComponent } from './components/about/about';
import { JoinUsComponent } from './components/join-us/join-us';


export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'partners', component: PartnersComponent },
  { path: 'about', component: AboutComponent },
  { path: 'join-us', component: JoinUsComponent }
];
