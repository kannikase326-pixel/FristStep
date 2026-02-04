import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginStudent {
  userInput: string = '';  // ✅ รับได้ทั้งชื่อหรืออีเมล
  password: string = '';

  constructor(private router: Router) {}

  // ✅ ฟังก์ชันล็อกอินปกติ
  login() {
    const savedUser = localStorage.getItem('tempUser');

    if (!savedUser) {
      alert('❌ ยังไม่มีข้อมูลผู้ใช้ กรุณาสมัครสมาชิกก่อน');
      return;
    }

    const user = JSON.parse(savedUser);

    // ✅ ตรวจสอบทั้ง username และ email
    const isMatch =
      (user.username === this.userInput || user.email === this.userInput) &&
      user.password === this.password;

    if (isMatch) {
      alert('✅ เข้าสู่ระบบสำเร็จ');
      this.router.navigate(['/home']);
    } else {
      alert('❌ ชื่อผู้ใช้/อีเมล หรือรหัสผ่านไม่ถูกต้อง');
    }
  }
openGoogleLogin() {
  window.open('https://accounts.google.com/ServiceLogin', '_blank');
}

openFacebookLogin() {
  window.open('https://www.facebook.com/login', '_blank');
}
}
