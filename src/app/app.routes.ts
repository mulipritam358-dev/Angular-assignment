import { Routes } from '@angular/router';
import { OrganisationDirectoryComponent } from './features/myorganisations/myorganisation-directory/myorganisation-directory';

export const routes: Routes = [

    {
        path: "",
        redirectTo: 'organisations',
        pathMatch: "full"
    }, 
    {
        path: "organisations",
        component: OrganisationDirectoryComponent
    }, {
        path: "*", 
        redirectTo: "organisations"
    }
];
