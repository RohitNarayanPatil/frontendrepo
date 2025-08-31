import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportService } from '../services/report.service';
 
@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.scss']

})
export class ReportsComponent implements OnInit {
  r:any
  reports:any[]=[]; loading=false;
  constructor(private report: ReportService) {}
  ngOnInit(): void {
    this.loading = true;
this.report.getReports().subscribe({
      next: (res:any)=>{ this.reports = res || []; this.loading=false; },
      error: ()=>{ this.loading=false; }
    });
  }
}