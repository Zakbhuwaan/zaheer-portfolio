import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { ProjectDetailComponent } from './components/project-details/project-details.component';

export const routes: Routes = [
    {path: '', component: HomeComponent},
    {path: 'projects/:category/:id', component: ProjectDetailComponent},
    {path: "**", redirectTo: ''}
];
