import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar';

@Component({
  selector: 'app-search-job',
  standalone: true,
  imports: [CommonModule, FormsModule, NavbarComponent],
  templateUrl: './search-job-page.html',
  styleUrls: ['./search-job-page.css']
})
export class SearchJobPage {
  // ✅ ตัวแปรฟิลเตอร์
  keyword: string = '';
  province: string = '';
  duration: string = '';
  school: string = '';
  category: string = '';
  transport: string = '';
  type: string = '';
  education: string = '';

  // 🔴 กลุ่มงานด่วน
  urgentJobs = [
    {
      title: 'โลจิสติกส์ (ด่วน)',
      logo: 'assets/search-job/urgentJobs1.png',
      company: 'บริษัท โลจิสติกส์ไทย',
      location: 'ชลบุรี'
    },
    {
      title: 'Content Creator (ด่วน)',
      logo: 'assets/search-job/urgentJobs2.png',
      company: 'สตูดิโอมีเดีย',
      location: 'กรุงเทพฯ'
    }
  ];

  // 👩‍💻 กลุ่มเปิดรับนักศึกษาฝึกงานทั่วไป
jobs = [
  {
    title: 'โลจิสติกส์',
    avatar: 'assets/search-job/avatar1.png',
    period: '5 ม.ค. 2569 - 24 เม.ย. 2569',
    education: 'ปริญญาตรี',
    major: 'การจัดการโลจิสติกส์',
    province: 'ชลบุรี'
  },
  {
    title: 'ลาม',
    avatar: 'assets/search-job/avatar2.png',
    period: '5 ม.ค. 2569 - 24 เม.ย. 2569',
    education: 'ปริญญาตรี',
    major: 'อีคอมเมิร์ซ',
    province: 'กรุงเทพฯ, เชียงราย, ชลบุรี'
  },
  {
    title: 'HR, ประสานงาน',
    avatar: 'assets/search-job/avatar3.png',
    period: '10 พ.ย. 2568 - 28 ก.พ. 2569',
    education: 'ปริญญาตรี',
    major: 'การจัดการ',
    province: 'กรุงเทพฯ, สมุทรปราการ, ชลบุรี'
  },
  {
    title: 'Cook',
    avatar: 'assets/search-job/avatar4.png',
    period: '10 ม.ค. 2569 - 20 เม.ย. 2569',
    education: 'ปริญญาตรี',
    major: 'เทคโนโลยีการประกอบอาหาร',
    province: 'ภูเก็ต'
  },
  {
    title: 'IT, HR',
    avatar: 'assets/search-job/avatar5.png',
    period: '3 พ.ย. 2568 - 3 เม.ย. 2569',
    education: 'ปริญญาตรี',
    major: 'คอมพิวเตอร์ธุรกิจ',
    province: 'กรุงเทพฯ'
  },
  {
    title: 'Marketing',
    avatar: 'assets/search-job/avatar6.png',
    period: '10 พ.ย. 2568 - 28 ก.พ. 2569',
    education: 'ไม่กำหนด',
    major: 'ไม่กำหนด',
    province: 'กรุงเทพฯ, สมุทรปราการ, ชลบุรี'
  },
  {
    title: 'Cook',
    avatar: 'assets/search-job/avatar7.png',
    period: '10 ม.ค. 2569 - 20 เม.ย. 2569',
    education: 'ปริญญาตรี',
    major: 'เทคโนโลยีการประกอบอาหาร',
    province: 'ภูเก็ต'
  },
  {
    title: 'HR',
    avatar: 'assets/search-job/avatar8.png',
    period: '3 พ.ย. 2568 - 3 เม.ย. 2569',
    education: 'ปริญญาตรี',
    major: 'การจัดการ',
    province: 'กรุงเทพฯ'
  },
  {
    title: 'Content creator',
    avatar: 'assets/search-job/avatar9.png',
    period: '10 พ.ย. 2568 - 28 ก.พ. 2569',
    education: 'ไม่กำหนด',
    major: 'ไม่กำหนด',
    province: 'กรุงเทพฯ, สมุทรปราการ, ชลบุรี'
  }
];


  // ✅ ฟังก์ชัน
  searchJobs() {
    alert(`🔍 ค้นหาด้วยคำว่า: ${this.keyword || '(ทั้งหมด)'}`);
  }

  apply(jobTitle: string) {
    alert(`✅ สมัครงานตำแหน่ง "${jobTitle}" เรียบร้อย!`);
  }
}
