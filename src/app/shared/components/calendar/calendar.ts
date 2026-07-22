import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface CalendarDay {
  day: number | null;
  isToday: boolean;
  hasAppointment: boolean;
}

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './calendar.html',
  styleUrl: './calendar.scss'
})
export class CalendarComponent {

  currentDate = new Date();

  monthNames = [
    'January', 'February', 'March', 'April',
    'May', 'June', 'July', 'August',
    'September', 'October', 'November', 'December'
  ];

  weekDays = [
    'Sun',
    'Mon',
    'Tue',
    'Wed',
    'Thu',
    'Fri',
    'Sat'
  ];

  // Temporary frontend data.
  // Later this will come from backend API.
  appointmentDates = [
    '2026-07-19',
    '2026-07-25',
    '2026-07-30'
  ];

  get currentMonth(): string {
    return this.monthNames[this.currentDate.getMonth()];
  }

  get currentYear(): number {
    return this.currentDate.getFullYear();
  }

  get calendarDays(): CalendarDay[] {

    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();

    const firstDay = new Date(
      year,
      month,
      1
    ).getDay();

    const daysInMonth = new Date(
      year,
      month + 1,
      0
    ).getDate();

    const days: CalendarDay[] = [];

    // Empty spaces before first day
    for (let i = 0; i < firstDay; i++) {

      days.push({
        day: null,
        isToday: false,
        hasAppointment: false
      });

    }

    // Actual month days
    for (let day = 1; day <= daysInMonth; day++) {

      days.push({
        day,
        isToday: this.checkToday(day),
        hasAppointment: this.checkAppointment(day)
      });

    }

    return days;
  }

  previousMonth(): void {

    this.currentDate = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() - 1,
      1
    );

  }

  nextMonth(): void {

    this.currentDate = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() + 1,
      1
    );

  }

  goToToday(): void {

    this.currentDate = new Date();

  }

  private checkToday(day: number): boolean {

    const today = new Date();

    return (
      day === today.getDate() &&
      this.currentDate.getMonth() === today.getMonth() &&
      this.currentDate.getFullYear() === today.getFullYear()
    );

  }

  private checkAppointment(day: number): boolean {

    const year = this.currentDate.getFullYear();

    const month = String(
      this.currentDate.getMonth() + 1
    ).padStart(2, '0');

    const formattedDay = String(day).padStart(2, '0');

    const date =
      `${year}-${month}-${formattedDay}`;

    return this.appointmentDates.includes(date);

  }

}