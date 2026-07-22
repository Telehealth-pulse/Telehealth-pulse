import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="relative overflow-hidden select-none">
      
      <!-- HERO SECTION -->
      <section class="relative py-20 lg:py-32 bg-gradient-to-b from-primary-50/50 to-white dark:from-slate-900 dark:to-slate-950 transition-colors duration-300">
        <!-- Floating shapes -->
        <div class="absolute top-1/4 left-1/10 w-96 h-96 bg-primary-400/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div class="absolute bottom-1/4 right-1/10 w-96 h-96 bg-accent-400/10 rounded-full blur-3xl animate-pulse-slow" style="animation-delay: 1.5s;"></div>

        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <!-- Hero Left -->
            <div class="space-y-6 text-center lg:text-left">
              <span class="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-full text-xs font-bold text-primary-600 dark:text-primary-400 bg-primary-100/60 dark:bg-primary-950/40 border border-primary-200 dark:border-primary-900/50">
                <span class="w-2 h-2 rounded-full bg-primary-500 animate-ping"></span>
                Next-Gen AI Clinical Triage System
              </span>
              <h1 class="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.1] font-display">
                Smart Patient Intake. <br />
                <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-accent-400">
                  Instant AI Triage.
                </span>
              </h1>
              <p class="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0">
                TeleHealth Pulse bridges the gap between patient symptoms and emergency clinic care. Submit medical details, receive instant AI triage scores, and alert clinical experts in seconds.
              </p>
              
              <div class="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a routerLink="/auth/register" class="w-full sm:w-auto px-8 py-3.5 flex items-center justify-center text-sm font-bold rounded-xl text-white bg-primary-600 hover:bg-primary-700 hover:shadow-lg shadow-primary-500/20 transform hover:-translate-y-0.5 transition-all">
                  Begin Smart Intake
                </a>
                <a href="#about" class="w-full sm:w-auto px-8 py-3.5 flex items-center justify-center text-sm font-bold rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all">
                  Learn How it Works
                </a>
              </div>

              <!-- Quick Trust stats -->
              <div class="grid grid-cols-3 gap-4 pt-8 border-t border-slate-100 dark:border-slate-900 max-w-md mx-auto lg:mx-0 text-center lg:text-left">
                <div>
                  <span class="text-2xl sm:text-3xl font-black text-slate-800 dark:text-white">99.4%</span>
                  <p class="text-[10px] sm:text-xs text-slate-500 font-bold uppercase tracking-wider">Uptime Logged</p>
                </div>
                <div>
                  <span class="text-2xl sm:text-3xl font-black text-slate-800 dark:text-white">&lt; 3 Sec</span>
                  <p class="text-[10px] sm:text-xs text-slate-500 font-bold uppercase tracking-wider">AI Response Time</p>
                </div>
                <div>
                  <span class="text-2xl sm:text-3xl font-black text-slate-800 dark:text-white">100%</span>
                  <p class="text-[10px] sm:text-xs text-slate-500 font-bold uppercase tracking-wider">HIPAA Secure</p>
                </div>
              </div>
            </div>

            <!-- Hero Right (Mock Graphic) -->
            <div class="relative flex justify-center lg:justify-end animate-fade-in">
              <div class="relative w-full max-w-md p-6 rounded-3xl bg-white/40 dark:bg-slate-900/40 backdrop-blur-xl border border-white/40 dark:border-slate-800/40 shadow-xl shadow-slate-100 dark:shadow-none">
                <!-- Vitals graph simulator -->
                <div class="bg-gradient-to-tr from-slate-900 to-slate-950 rounded-2xl p-5 text-white space-y-4">
                  <div class="flex justify-between items-center">
                    <span class="text-xs uppercase font-bold text-slate-400 tracking-wider">Emergency Alert</span>
                    <span class="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></span>
                  </div>
                  <div class="space-y-1">
                    <span class="text-2xl font-black">AI Urgency: 94%</span>
                    <p class="text-xs text-red-400 font-bold">Tier 1 - Resuscitation Case</p>
                  </div>
                  <!-- Graph simulation -->
                  <div class="h-20 flex items-end gap-1.5 pt-2">
                    <div class="flex-1 bg-red-500 rounded" style="height: 40%"></div>
                    <div class="flex-1 bg-red-500 rounded" style="height: 60%"></div>
                    <div class="flex-1 bg-red-500 rounded" style="height: 50%"></div>
                    <div class="flex-1 bg-red-500 rounded" style="height: 80%"></div>
                    <div class="flex-1 bg-red-500 rounded" style="height: 95% ; animation: pulse 1.5s infinite"></div>
                  </div>
                  <div class="flex justify-between items-center text-[10px] text-slate-500 font-semibold border-t border-slate-800 pt-3">
                    <span>Patient: John Doe (45M)</span>
                    <span>BP: 165/98 mmHg</span>
                  </div>
                </div>

                <!-- Secondary panel -->
                <div class="absolute -bottom-6 -left-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-4 rounded-2xl shadow-lg max-w-[200px]">
                  <div class="flex items-center gap-2.5">
                    <div class="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="w-4 h-4">
                        <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                    </div>
                    <div>
                      <h4 class="text-xs font-bold text-slate-800 dark:text-white">Case Dispatched</h4>
                      <p class="text-[10px] text-slate-500">Doctor Sarah Assigned</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <!-- ABOUT SECTION -->
      <section id="about" class="py-20 bg-white dark:bg-slate-950 transition-colors duration-300">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center max-w-3xl mx-auto space-y-4">
            <h2 class="text-xs uppercase font-extrabold tracking-widest text-primary-500">About TeleHealth Pulse</h2>
            <h3 class="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight font-display">
              Pioneering Intelligent Patient Care Timelines
            </h3>
            <p class="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Every second counts during clinical intakes. TeleHealth Pulse is built to capture structured patient details and symptom durations, applying state-of-the-art diagnostic triage matching algorithms to categorize case urgencies, helping doctors focus on critical emergencies first.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            <div class="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/50 space-y-4">
              <div class="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-950 text-primary-600 dark:text-primary-400 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                </svg>
              </div>
              <h4 class="font-bold text-slate-800 dark:text-white text-lg">Structured Intake forms</h4>
              <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Step-by-step smart inputs capture patient vitals, pain scale metrics, temperature, pulse rates, and symptom descriptions without omissions.
              </p>
            </div>

            <div class="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/50 space-y-4">
              <div class="w-10 h-10 rounded-xl bg-accent-100 dark:bg-accent-950 text-accent-600 dark:text-accent-400 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
                </svg>
              </div>
              <h4 class="font-bold text-slate-800 dark:text-white text-lg">Instant AI Triage Sorting</h4>
              <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Categorizes incoming patient reviews into color-coded urgency buckets (Red, Orange, Yellow, Green) instantly using matching medical databases.
              </p>
            </div>

            <div class="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/50 space-y-4">
              <div class="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                </svg>
              </div>
              <h4 class="font-bold text-slate-800 dark:text-white text-lg">Emergency Alerts Engine</h4>
              <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Triggers critical warnings to clinic dashboards and initiates SMS notifications if patient health indicators are high-risk.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- FEATURES DETAIL -->
      <section id="features" class="py-20 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <!-- Features Left -->
            <div class="space-y-6">
              <span class="text-xs uppercase font-extrabold tracking-widest text-primary-500">Security & Compliance</span>
              <h3 class="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight font-display">
                HIPAA Compliant, Secured Clinical Intelligence
              </h3>
              <p class="text-sm text-slate-600 dark:text-slate-350">
                Patient records and symptom submissions are guarded by state-of-the-art end-to-end data encryption parameters, satisfying health industry security benchmarks.
              </p>
              
              <ul class="space-y-4">
                <li class="flex items-start gap-3 text-xs text-slate-600 dark:text-slate-300 font-medium">
                  <span class="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">✔</span>
                  <span>End-to-End Encryption for all attachments, images and voice logs.</span>
                </li>
                <li class="flex items-start gap-3 text-xs text-slate-600 dark:text-slate-300 font-medium">
                  <span class="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">✔</span>
                  <span>Audited activity log trackers tracking all admin and provider access operations.</span>
                </li>
                <li class="flex items-start gap-3 text-xs text-slate-600 dark:text-slate-300 font-medium">
                  <span class="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center flex-shrink-0">✔</span>
                  <span>Fast integration configurations to map with Spring Boot and PDB systems.</span>
                </li>
              </ul>
            </div>

            <!-- Features Right -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div class="p-5 bg-white dark:bg-slate-800 rounded-2xl shadow-sm space-y-2 border border-slate-100 dark:border-slate-700/50">
                <span class="text-xs uppercase font-extrabold text-primary-500">For Patients</span>
                <h4 class="font-bold text-slate-800 dark:text-white text-base">Simple Intakes</h4>
                <p class="text-xs text-slate-500 leading-relaxed">
                  Draft intakes anytime. Log severity durations. Access timelines and previous doctor prescriptions.
                </p>
              </div>

              <div class="p-5 bg-white dark:bg-slate-800 rounded-2xl shadow-sm space-y-2 border border-slate-100 dark:border-slate-700/50">
                <span class="text-xs uppercase font-extrabold text-accent-500">For Doctors</span>
                <h4 class="font-bold text-slate-800 dark:text-white text-base">Case Prioritization</h4>
                <p class="text-xs text-slate-500 leading-relaxed">
                  Avoid backlog scanning. Respond to red critical alarms. Write clinical reviews and assign schedules.
                </p>
              </div>

              <div class="p-5 bg-white dark:bg-slate-800 rounded-2xl shadow-sm space-y-2 border border-slate-100 dark:border-slate-700/50">
                <span class="text-xs uppercase font-extrabold text-purple-500">For Admins</span>
                <h4 class="font-bold text-slate-800 dark:text-white text-base">Resource Metrics</h4>
                <p class="text-xs text-slate-500 leading-relaxed">
                  Observe storage quotas, active user registrations, component responses, and download audit logs.
                </p>
              </div>

              <div class="p-5 bg-white dark:bg-slate-800 rounded-2xl shadow-sm space-y-2 border border-slate-100 dark:border-slate-700/50">
                <span class="text-xs uppercase font-extrabold text-rose-500">AI Engine</span>
                <h4 class="font-bold text-slate-800 dark:text-white text-base">Triage Validation</h4>
                <p class="text-xs text-slate-500 leading-relaxed">
                  Calculates confidence indexes, maps with historical files and suggests medical next-steps automatically.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <!-- HOW IT WORKS -->
      <section id="how-it-works" class="py-20 bg-white dark:bg-slate-950 transition-colors duration-300">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center max-w-3xl mx-auto space-y-4">
            <h2 class="text-xs uppercase font-extrabold tracking-widest text-primary-500">Intake Process</h2>
            <h3 class="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight font-display">
              Three Simple Steps to Safety
            </h3>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 relative">
            
            <!-- Step 1 -->
            <div class="text-center space-y-3 relative z-10">
              <div class="w-12 h-12 rounded-full bg-primary-600 text-white flex items-center justify-center font-black mx-auto shadow-md">
                1
              </div>
              <h4 class="font-bold text-slate-800 dark:text-white text-lg">Input Health Vitals</h4>
              <p class="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto leading-relaxed">
                Log temperature, blood pressures, and pain severity scale ratings in the multi-step intake wizard.
              </p>
            </div>

            <!-- Step 2 -->
            <div class="text-center space-y-3 relative z-10">
              <div class="w-12 h-12 rounded-full bg-accent-500 text-white flex items-center justify-center font-black mx-auto shadow-md">
                2
              </div>
              <h4 class="font-bold text-slate-800 dark:text-white text-lg">AI Triage Sorting</h4>
              <p class="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto leading-relaxed">
                Our smart assessment engine parses entries and suggests an emergency tier sorting.
              </p>
            </div>

            <!-- Step 3 -->
            <div class="text-center space-y-3 relative z-10">
              <div class="w-12 h-12 rounded-full bg-slate-800 text-white flex items-center justify-center font-black mx-auto shadow-md">
                3
              </div>
              <h4 class="font-bold text-slate-800 dark:text-white text-lg">Provider Review</h4>
              <p class="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto leading-relaxed">
                Doctors review clinical entries, approve directions, send prescriptions, or call video consults.
              </p>
            </div>

          </div>
        </div>
      </section>

      <!-- TESTIMONIALS -->
      <section class="py-20 bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 class="text-xs uppercase font-extrabold tracking-widest text-primary-500">Testimonials</h2>
            <h3 class="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white font-display">
              Clinically Endorsed Success Stories
            </h3>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700/50 space-y-4">
              <p class="text-sm text-slate-600 dark:text-slate-300 italic">
                "Integrating TeleHealth Pulse inside our triage center drastically trimmed patient wait lists. The automatic vital alarms alerts our physicians to acute cases with 98% accuracy."
              </p>
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-700 dark:text-white text-xs uppercase">
                  DJ
                </div>
                <div>
                  <h4 class="text-xs font-bold text-slate-800 dark:text-white">Dr. Sarah Jenkins, MD</h4>
                  <p class="text-[10px] text-slate-400">Chief of Emergency Triage, Pulse Center</p>
                </div>
              </div>
            </div>

            <div class="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700/50 space-y-4">
              <p class="text-sm text-slate-600 dark:text-slate-300 italic">
                "I logged my heart palpitations via the intake wizard. The triage report categorized it as high-risk, alerting the clinic nurse immediately. I was admitted in under 15 minutes."
              </p>
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-700 dark:text-white text-xs uppercase">
                  JD
                </div>
                <div>
                  <h4 class="text-xs font-bold text-slate-800 dark:text-white">John Doe, Patient</h4>
                  <p class="text-[10px] text-slate-400">Hypertension Management User</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- CONTACT SECTION -->
      <section id="contact" class="py-20 bg-white dark:bg-slate-950 transition-colors duration-300">
        <div class="max-w-3xl mx-auto px-4 sm:px-6">
          <div class="text-center space-y-4 mb-10">
            <h2 class="text-xs uppercase font-extrabold tracking-widest text-primary-500">Contact Us</h2>
            <h3 class="text-3xl font-black text-slate-900 dark:text-white font-display">Get in Touch with Our Team</h3>
          </div>

          <form (submit)="handleContactSubmit()" class="space-y-6">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Name</label>
                <input type="text" [(ngModel)]="contactName" name="name" required
                       class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
                <input type="email" [(ngModel)]="contactEmail" name="email" required
                       class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all" />
              </div>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">How can we assist you?</label>
              <textarea rows="4" [(ngModel)]="contactMsg" name="message" required
                        class="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all"></textarea>
            </div>
            
            <button type="submit" class="w-full py-3.5 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl shadow-md shadow-primary-500/20 transform hover:-translate-y-0.5 transition-all text-sm">
              Send Message
            </button>
          </form>
        </div>
      </section>

    </div>
  `
})
export class LandingComponent {
  private toastService = inject(ToastService);

  contactName = '';
  contactEmail = '';
  contactMsg = '';

  handleContactSubmit() {
    if (this.contactName && this.contactEmail && this.contactMsg) {
      this.toastService.success('Thank you! Your message has been sent successfully. Our support desk will reach out soon.');
      this.contactName = '';
      this.contactEmail = '';
      this.contactMsg = '';
    } else {
      this.toastService.error('Please complete all message fields before submitting.');
    }
  }
}
export type LandingComponent = typeof LandingComponent;
