import { Component, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../navbar/navbar';

@Component({
  selector: 'app-companies',
  standalone: true,
  templateUrl: './companies.html',
  styleUrls: ['./companies.css'],
  imports: [CommonModule, NavbarComponent],
})
export class CompaniesComponent {
  @ViewChild('scrollContainer') scrollContainer!: ElementRef;

  showDropdown = false;

  toggleDropdown() {
    this.showDropdown = !this.showDropdown;
  }

  closeDropdown() {
    this.showDropdown = false;
  }

  featuredCompanies = [
    { logo: 'assets/companies/Krungsri.png', name: 'krungsri', jobs: 83 },
    { logo: 'assets/companies/scb.png', name: 'SCB', jobs: 32 },
    { logo: 'assets/companies/PTT OR.png', name: 'PTT Oil and Retail Business', jobs: 7 },
    { logo: 'assets/companies/shell.png', name: 'Shell', jobs: 8 },
    { logo: 'assets/companies/Com.png', name: 'Com7', jobs: 7 },
    { logo: 'assets/companies/Big C.png', name: 'Big C', jobs: 56 },
    { logo: 'assets/companies/TUG.png', name: 'Thai Union Group', jobs: 28 },
    { logo: 'assets/companies/Betagro.png', name: 'Betagro', jobs: 50 },
  ];

 popularCompanies = [
  { name: 'ธนาคารไทยพาณิชย์', logo: 'assets/companies/scb.png', reviews: 189, rating: 5 },
  { name: 'สสส.', logo: 'assets/companies/sss.png', reviews: 129, rating: 4 },
  { name: 'AIS', logo: 'assets/companies/ais.png', reviews: 15, rating: 5 },
  { name: 'ปตท.', logo: 'assets/companies/ptt.png', reviews: 134, rating: 5 },
  { name: 'Shopee', logo: 'assets/companies/shopee.png', reviews: 13, rating: 4 },
  { name: 'ไทย แอร์เอเชีย จำกัด', logo: 'assets/companies/air.png', reviews: 21, rating: 5 },
  { name: 'บริษัท ริเวอร์พลัส จำกัด', logo: 'assets/companies/01.png', reviews: 19, rating: 4 },
  { name: 'วันไทยอุตสาหกรรมการอาหาร', logo: 'assets/companies/02.png', reviews: 5, rating: 5 },
  { name: 'ไฮ-เทค แอพพาเรล', logo: 'assets/companies/ไฮ-เทค.png', reviews: 11, rating: 5 },
];

allCompanies = [
  { name: 'ธนาคารเกียรตินาคินภัทร จำกัด (มหาชน)', rating: 5 },
  { name: 'ธนาคารไทยพาณิชย์', rating: 4 },
  { name: 'บมจ.ซีพีเอ็กซ์ตร้า (โลตัส)', rating: 4 },
  { name: 'ธนาคารกรุงเทพ', rating: 4 },
  { name: 'ปูนซิเมนต์ไทย จำกัด (มหาชน)', rating: 4 },
  { name: 'บิ๊กซี ซูเปอร์เซ็นเตอร์ จำกัด (มหาชน)', rating: 4 },
  { name: 'Aura Bangkok Clinic Co., Ltd.', rating: 5 },
  { name: 'บริษัท โทเกิ้ล แอกเซ็ส คอมมูนิเคชั่น จำกัด (มหาชน)', rating: 4 },
  { name: 'วัดสัน ประเทศไทย', rating: 5 },
  { name: 'เดอะ มอลล์ กรุ๊ป จำกัด', rating: 4 },
  { name: 'อิโก้เท็กซ์เซอร์วิสเซส จำกัด', rating: 4 },
  { name: 'พฤกษา เรียลเอสเตท จำกัด (มหาชน)', rating: 4 },
  { name: 'Asia Internship Program (AIP)', rating: 5 },
  { name: 'ไทยซัมซุงอิเลคโทรนิคส์ จำกัด', rating: 4 },
  { name: 'บริษัท เอไอเอ จำกัด (AIA)', rating: 4 },
  { name: 'สตาร์บัคส์ คอฟฟี่ (ประเทศไทย)', rating: 4 },
  { name: 'เจริญโภคภัณฑ์อาหาร จำกัด', rating: 3 },
  { name: 'เครือ เอ็กซ์เพรส (ประเทศไทย) จำกัด', rating: 4 },
  { name: 'ลอรีอัล (ประเทศไทย) จำกัด', rating: 4 },
  { name: 'บริษัท ช้อปปี้ (ประเทศไทย) จำกัด', rating: 4 },
  { name: 'ทรู คอร์ปอเรชั่น จำกัด (มหาชน)', rating: 4 },
  { name: 'ซีพี ออลล์ จำกัด (มหาชน)', rating: 4 },
  { name: 'ธนาคารกสิกรไทย', rating: 4 },
  { name: 'บริษัท แอดวานซ์ อินโฟร์ เซอร์วิส จำกัด (มหาชน)', rating: 4 },
  { name: 'ธนาคารยูโอบี จำกัด (มหาชน)', rating: 4 },
  { name: 'ธนาคารกรุงศรีอยุธยา จำกัด (มหาชน)', rating: 4 },
  { name: 'ธนาคารทหารไทยธนชาต จำกัด (มหาชน)', rating: 4 },
  { name: 'ธนาคารกรุงไทย จำกัด (มหาชน)', rating: 4 },
  { name: 'โฮม โปรดักส์ เซ็นเตอร์ จำกัด (มหาชน)', rating: 4 },
  { name: 'บริษัท เอ็ชซอมโมบิล จำกัด', rating: 4 },
  { name: 'ธนาคารธนชาต จำกัด (มหาชน)', rating: 4 },
  { name: 'สยามแม็คโคร จำกัด (มหาชน)', rating: 4 },
  { name: 'คิง เพาเวอร์ อินเตอร์เนชั่นแนล จำกัด', rating: 4 },
  { name: 'หัวเหว่ย เทคโนโลยี', rating: 4 },
  { name: 'ReverseAds', rating: 5 },
  { name: 'เบอร์ลี่ ยุคเกอร์ จำกัด (มหาชน) (BJC)', rating: 4 },
  { name: 'การบินไทย จำกัด (มหาชน)', rating: 4 },
  { name: 'เอฟดับบลิวดี ประกันชีวิต จำกัด (มหาชน)', rating: 4 },
  { name: 'ไทย แอร์เอเชีย จำกัด', rating: 5 },
  { name: 'ธนาเลี่ยมไทย ตีบัลลันซ์เมนต์ จำกัด', rating: 4 }
];

  scrollLeft() {
    this.scrollContainer.nativeElement.scrollBy({ left: -300, behavior: 'smooth' });
  }

  scrollRight() {
    this.scrollContainer.nativeElement.scrollBy({ left: 300, behavior: 'smooth' });
  }
}
