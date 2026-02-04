import { Routes } from '@angular/router';

// ✅ Import เฉพาะที่จำเป็นต้องโหลดตรง ๆ (ที่ยังไม่ได้ทำ lazy load)
import { LoginStudent } from './pages/login-student/login';
import { LoginCompanyPage } from './pages/login-company/login-company';
import { RegisterStudent } from './pages/register-student/register-student';
import { RegisterCompanyPage } from './pages/register-company/register-company';
import { CompaniesComponent } from './pages/companies/companies';
import { ProfileComponent} from './pages/profile/profile'; 
import { SearchJobPage } from './pages/search-job/search-job-page';


export const routes: Routes = [
  // 🏠 หน้าเริ่มต้น -> ไปหน้า home
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  // ✅ Lazy load หน้า home
  { 
    path: 'home', 
    loadComponent: () => import('./pages/home/home').then(m => m.HomePage) 
  },

  // 👩‍🎓 เข้าสู่ระบบนักศึกษา
  { path: 'login-student', component: LoginStudent },

  // 🏢 เข้าสู่ระบบผู้ประกอบการ
  { path: 'login-company', component: LoginCompanyPage },

  // 📝 สมัครนักศึกษา
  { path: 'register-student', component: RegisterStudent },

  // 🏭 สมัครผู้ประกอบการ
  { path: 'register-company', component: RegisterCompanyPage },

  // 🏢 หน้าบริษัทที่น่าสนใจ
  { path: 'companies', component: CompaniesComponent },
// 👤 หน้าโปรไฟล์
{ path: 'profile', component: ProfileComponent },

// 🔍 หน้าค้นหางาน
{ path: 'search-job', component: SearchJobPage },

// ⚠️ fallback route (ถ้า path ไม่ตรง)
{ path: '**', redirectTo: 'home' }
];
