import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { bootstrapApplication } from '@angular/platform-browser';

type Role = 'admin' | 'pls-user' | 'oms-reports-user';
@Component({
 selector:'app-root', standalone:true, imports:[CommonModule,FormsModule],
 template:`
 <main class="layout">
  <header><div class="logo">iCloud <span>/ RPO</span></div><div class="status">Angular 18 modular demo</div></header>
  <section *ngIf="!loggedIn" class="login">
   <p class="eyebrow">ROOT APPLICATION</p><h1>Welcome back</h1><p>Sign in to access your assigned projects.</p>
   <label>Username</label><input [(ngModel)]="username" placeholder="admin">
   <label>Password</label><input [(ngModel)]="password" type="password" placeholder="demo123">
   <label>Demo role</label><select [(ngModel)]="role"><option value="admin">Admin — all projects</option><option value="pls-user">PLS developer</option><option value="oms-reports-user">OMS Reports developer</option></select>
   <button (click)="login()">Sign in</button><small>Demo only: admin / demo123. Role selector demonstrates permissions.</small>
   <p class="error" *ngIf="error">{{error}}</p>
  </section>
  <section *ngIf="loggedIn">
   <div class="welcome"><div><p class="eyebrow">PROJECT WORKSPACE</p><h1>Project Dashboard</h1><p>Signed in as <b>{{role}}</b>. Only permitted projects/workflows are shown.</p></div><button class="outline" (click)="logout()">Logout</button></div>
   <div class="cards">
    <article class="project" *ngFor="let project of visibleProjects">
     <div class="project-head"><span class="pill">{{project.code}}</span><span class="live">● Available</span></div>
     <h2>{{project.name}}</h2><p>{{project.description}}</p>
     <div class="workflow" *ngFor="let flow of project.workflows"><span>{{flow}}</span><span class="allowed">Authorized</span></div>
     <a [href]="project.url" target="_blank" rel="noreferrer">Open {{project.code}} application ↗</a>
    </article>
   </div>
   <aside><b>Architecture note:</b> This demo uses separate app URLs/containers. For a seamless single-page experience, configure Angular Native Federation with Root as host and PLS/SMA/OMS as remotes.</aside>
  </section>
 </main>`,
 styles:[`
 :host{display:block;min-height:100vh;background:#f3f5fa;color:#172033;font-family:Inter,Arial,sans-serif}
 .layout{max-width:1180px;margin:auto;padding:26px}
 header,.welcome,.project-head{display:flex;justify-content:space-between;align-items:center}
 .logo{font-size:23px;font-weight:800}.logo span{color:#667085;font-weight:500}
 .status,.pill{background:#e9edff;color:#3453bd;padding:8px 12px;border-radius:20px;font-size:12px}
 .login{max-width:430px;margin:8vh auto;background:white;padding:34px;border-radius:20px;box-shadow:0 15px 50px #17203312}
 .eyebrow{font-size:11px;letter-spacing:2px;color:#5368c5;font-weight:800}
 h1{font-size:36px;margin:8px 0} label{display:block;margin:16px 0 6px;font-size:13px;font-weight:700}
 input,select{width:100%;padding:13px;border:1px solid #dce1eb;border-radius:9px;background:white}
 button{border:0;border-radius:9px;padding:13px 18px;background:#3453bd;color:white;font-weight:700;cursor:pointer;margin-top:20px}
 .login button{width:100%}small{display:block;color:#7a8498;margin-top:15px}.error{color:#c0392b}
 .cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px;margin:26px 0}
 .project{background:white;padding:24px;border:1px solid #e4e8f0;border-radius:16px;box-shadow:0 8px 28px #17203308}
 .project h2{margin:18px 0 5px}.project p{color:#667085;min-height:38px}
 .live,.allowed{color:#16835d;font-size:12px}.workflow{display:flex;justify-content:space-between;border-top:1px solid #edf0f5;padding:12px 0;font-size:13px}
 a{display:inline-block;margin-top:12px;color:#3453bd;text-decoration:none;font-weight:700}
 aside{padding:18px;background:#fff8e8;border:1px solid #f3dfac;border-radius:12px;color:#6c5520}
 .outline{background:white;color:#3453bd;border:1px solid #cbd4f4;margin:0}
 `]
})
class AppComponent{
 username='admin'; password='demo123'; role:Role='admin'; loggedIn=false; error='';
 private allProjects=[
  {code:'PLS',name:'Production Lifecycle System',description:'Masters, Production and Reports workflows.',url:'http://localhost:4201',workflows:['Masters','Production','Reports'],roles:['admin','pls-user']},
  {code:'SMA',name:'Supply Management Application',description:'Vendor, Inventory, Logistics and Reports workflows.',url:'http://localhost:4202',workflows:['Vendor','Inventory','Logistics','Reports'],roles:['admin']},
  {code:'OMS',name:'Order Management System',description:'Orders, Fulfilment, Returns and Reports workflows.',url:'http://localhost:4203',workflows:['Orders','Fulfilment','Returns','Reports'],roles:['admin','oms-reports-user']}
 ];
 get visibleProjects(){return this.allProjects.filter(p=>p.roles.includes(this.role)).map(p=>({...p,workflows:p.code==='OMS'&&this.role==='oms-reports-user'?['Reports']:p.workflows}));}
 login(){if(this.username==='admin'&&this.password==='demo123'){this.loggedIn=true;this.error='';}else{this.error='Invalid demo credentials. Use admin / demo123.';}}
 logout(){this.loggedIn=false;}
}
bootstrapApplication(AppComponent).catch(console.error);
