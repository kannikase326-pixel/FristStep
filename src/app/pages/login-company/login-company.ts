import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login-company',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login-company.html',
  styleUrls: ['./login-company.css']
})
export class LoginCompanyPage {
  userInput: string = '';
  password: string = '';

  constructor(private router: Router) {}
login() {
  const savedUser = localStorage.getItem('companyUser');

  if (!savedUser) {
    alert('❌ ยังไม่มีผู้ใช้ในระบบ กรุณาสมัครก่อน');
    return;
  }

  // ✅ แปลงข้อมูลจาก localStorage เป็น object
  const user = JSON.parse(savedUser);
  console.log('ข้อมูลผู้ใช้จาก localStorage:', user);

  // ✅ ตรวจสอบว่าอีเมลและรหัสผ่านตรงกันไหม
  if (this.userInput === user.email && this.password === user.password) {
    alert('✅ เข้าสู่ระบบสำเร็จ!');
    this.router.navigate(['/home']);
  } else {
    alert('❌ อีเมลหรือรหัสผ่านไม่ถูกต้อง!');
    console.log('กรอก:', this.userInput, this.password);
    console.log('ใน localStorage:', user.email, user.password);
  }
}
  openGoogleLogin() {
    window.open('https://accounts.google.com/ServiceLogin', '_blank');
  }

  openFacebookLogin() {
    window.open('https://www.facebook.com/login', '_blank');
  }
}
