import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register-company',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register-company.html',
  styleUrls: ['./register-company.css']
})
export class RegisterCompanyPage {

  formData = {
    username: '',
    password: '',
    confirmPassword: '',
    companyName: '',
    companyType: '',
    companyAddress: '',
    phone: '',
    email: '',
    agree1: false,
    agree2: false,
    newsEmail: false,
    newsSMS: false
  };

  constructor(private router: Router) {}

  hasUpperLower(password: string): boolean {
    return /[a-z]/.test(password) && /[A-Z]/.test(password);
  }

  hasNumber(password: string): boolean {
    return /\d/.test(password);
  }

  hasSpecial(password: string): boolean {
    return /[@#$%]/.test(password);
  }

onSubmit() {
  const { companyName, email, password, confirmPassword } = this.formData;

  if (!companyName || !email || !password || !confirmPassword) {
    alert('⚠️ กรุณากรอกข้อมูลให้ครบทุกช่อง');
    return;
  }

  if (password !== confirmPassword) {
    alert('⚠️ รหัสผ่านไม่ตรงกัน');
    return;
  }

  // ✅ เก็บเฉพาะข้อมูลที่ใช้ล็อกอินลง localStorage (ไม่ต้องเก็บ formData ซ้อน)
  const saveData = {
    email: email.trim(),
    password: password.trim(),
    companyName: companyName.trim(),
  };

  localStorage.setItem('companyUser', JSON.stringify(saveData));

  alert('✅ สมัครสมาชิกผู้ประกอบการสำเร็จ!');
  this.router.navigate(['/login-company']);
}
}
