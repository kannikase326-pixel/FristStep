import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

interface RegisterForm {
  username: string;
  password: string;
  confirmPassword: string;
  email: string;
  agree1: boolean;    // ยอมรับการเป็นสมาชิกผู้สมัครงาน
  agree2: boolean;    // ยอมรับเงื่อนไขการใช้บริการ
  newsEmail: boolean; // รับข่าวสารทางอีเมล
  newsSMS: boolean;   // รับข่าวสารทาง SMS
}

@Component({
  selector: 'app-register-student',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register-student.html',
  styleUrls: ['./register-student.css']
})
export class RegisterStudent {
 formData = {
  username: '',
  password: '',
  confirmPassword: '',
  email: '',
  agree1: false,
  agree2: false,
  newsEmail: true,
  newsSMS: true
};


  constructor(private router: Router) {}

  hasUpperLower(value: string): boolean {
    return /[A-Z]/.test(value) && /[a-z]/.test(value);
  }

  hasNumber(value: string): boolean {
    return /\d/.test(value);
  }

  hasSpecial(value: string): boolean {
    return /[!@#$%^&*(),.?":{}|<>]/.test(value);
  }

  async onSubmit() {
    const {
      username,
      password,
      confirmPassword,
      email,
      agree1,
      agree2,
      newsEmail,
      newsSMS
    } = this.formData;

    // ✅ ตรวจสอบการกรอกข้อมูล
    if (!username || !password || !email) {
      alert('⚠️ กรุณากรอกข้อมูลให้ครบ');
      return;
    }

    // ✅ ตรวจสอบรหัสผ่านตรงกันหรือไม่
    if (password !== confirmPassword) {
      alert('⚠️ รหัสผ่านไม่ตรงกัน');
      return;
    }

    // ✅ ตรวจสอบว่าผู้ใช้กดยอมรับเงื่อนไขหรือยัง
    if (!agree1 || !agree2) {
      alert('⚠️ กรุณายอมรับเงื่อนไขการสมัครสมาชิกทั้งหมด');
      return;
    }

    // ✅ บันทึกข้อมูลใน localStorage
    const userData = {
      username,
      password,
      email,
      newsEmail,
      newsSMS
    };

    localStorage.setItem('tempUser', JSON.stringify(userData));

    alert('✅ สมัครสมาชิกสำเร็จ! กรุณาเข้าสู่ระบบ');
    this.router.navigate(['/login-student']);
  }
}
