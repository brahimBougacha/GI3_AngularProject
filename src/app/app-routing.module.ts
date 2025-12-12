import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MemberComponent } from './member/member.component';
import { MemberFormComponent } from './member-form/member-form.component';
import { DashbordComponent } from './dashbord/dashbord.component';
import { ArticlesComponent } from './articles/articles.component';
import { ToolsComponent } from './tools/tools.component';
import { EventComponent } from './event/event.component';

const routes: Routes = [
    {
        path:'',
        pathMatch: 'full',
        component: MemberComponent    
    },
    {
        path:'create',
        pathMatch: 'full',
        component: MemberFormComponent,
    },
    {
        path:':id/edit',
        pathMatch: 'full',
        component: MemberFormComponent,
    },
    {
        path:'dashboard',
        component: DashbordComponent,
    },
    {
        path:'articles',
        component: ArticlesComponent,

    },
    {
        path:'tools',
        component: ToolsComponent,

    },
    {
        path: 'events',
        component: EventComponent,

    },
    
    {
        path:'**',
        component: MemberComponent,
    }
    
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
