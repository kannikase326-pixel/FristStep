import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
  imports: [CommonModule, NavbarComponent],
})
export class HomePage {
  featuredCompanies = [
    { name: 'บริษัท เอราเมง จำกัด', logo: 'assets/company/arhen.png' },
    { name: 'บริษัท ซี.เอ็ม.เอส. คอนโทรล ซิสเท็ม จำกัด', logo: 'assets/company/cms.png' },
    { name: 'บริษัท เจ เอ็ม ที เน็ทเวอร์ค เซอร์วิสเซ็ส จำกัด', logo: 'assets/company/jmt.png' },
    { name: 'บริษัท วี  ฟิสเนส จำกัด', logo: 'assets/company/we.png' },
    { name: 'บริษัท ปตท. จำกัด (มหาชน)', logo: 'assets/company/ptt.png' },
  ];

  internshipJobs = [
    {
      company: 'MOVF Studio',
      logo: 'assets/company/movf.png',
      positions: [
        'Marketing (Community)',
        'Marketing Event',
        'Business Development',
        'Graphic Designer',
      ],
    },
    {
      company: 'INTERMK Network',
      logo: 'assets/company/intermk.png',
      positions: [
        'พนักงานบริการลูกค้า/Call Center',
        'ฝ่ายการตลาด',
        'ฝ่ายขาย',
      ],
    },
    {
      company: 'Central Group',
      logo: 'assets/company/central.png',
      positions: [
        'Marketing internship',
        'Communication skill',
        'Corporate marketing strategies',
      ],
    },
    {
      company: 'Firstboard Sdn Bhd',
      logo: 'assets/company/firstboard.png',
      positions: [
        'Marketing Internship',
        'งานบัญชี/ธุรการทั่วไป',
      ],
    },
  ];

  tags = [
    'นักศึกษาฝึกงาน',
    'content creator',
    'HR',
    'finance',
    'ux/ui designer',
    'developer',
    'data engineer',
    'การตลาด',
    'พาร์ทไทม์',
    'work from home',
    'marketing',
    'กรุงเทพฯ',
    'sales',
    'สื่อ',
    'ชลบุรี',
  ];
}
