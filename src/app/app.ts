import { CommonModule } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize } from 'rxjs';

import { EDUCATION, EXPERIENCES, PROFILE, PROJECTS, SKILLS } from './data/profile.data';
import {
  ContactMessage,
  EducationItem,
  ExperienceItem,
  Profile,
  ProjectItem,
  SkillCategory,
  SocialLink,
} from './models/profile.models';
import { AuthService } from './services/auth.service';
import { ContactService } from './services/contact.service';
import { ProfileService } from './services/profile.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  private readonly formBuilder = inject(FormBuilder);
  private readonly contactService = inject(ContactService);
  private readonly profileService = inject(ProfileService);
  private readonly authService = inject(AuthService);

  protected readonly profileState = signal<Profile>({
    ...PROFILE,
    experiences: EXPERIENCES,
    education: EDUCATION,
    skills: SKILLS,
    projects: PROJECTS,
  });

  protected readonly isSubmitting = signal(false);
  protected readonly feedback = signal('');
  protected readonly statusMessage = signal('');
  protected readonly isDarkMode = signal(false);
  protected readonly isAdminLoggedIn = signal(false);
  protected readonly adminLoading = signal(false);
  protected readonly contactMessages = signal<ContactMessage[]>([]);
  protected readonly currentYear = new Date().getFullYear();

  protected readonly profile = computed(() => this.profileState());
  protected readonly experiences = computed(() => this.profileState().experiences);
  protected readonly education = computed(() => this.profileState().education);
  protected readonly skills = computed(() => this.profileState().skills);
  protected readonly projects = computed(() => this.profileState().projects);

  protected readonly contactForm = this.formBuilder.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    subject: ['', [Validators.required, Validators.minLength(5)]],
    message: ['', [Validators.required, Validators.minLength(15)]],
  });

  protected readonly hasTechnicalSkills = computed(() =>
    this.skills().some((category) => category.title.toLowerCase().includes('technical')),
  );

  protected readonly adminLoginForm = this.formBuilder.nonNullable.group({
    email: ['admin@portfolio.com', [Validators.required, Validators.email]],
    password: ['Admin@123', [Validators.required, Validators.minLength(6)]],
  });

  protected readonly cmsProfileForm = this.formBuilder.nonNullable.group({
    name: ['', Validators.required],
    role: ['', Validators.required],
    summary: ['', Validators.required],
    location: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: ['', Validators.required],
    availability: ['', Validators.required],
    resumeUrl: ['/resume.pdf', Validators.required],
    darkModeDefault: [false],
  });

  protected readonly socialForm = this.formBuilder.nonNullable.group({
    label: ['', Validators.required],
    url: ['', Validators.required],
  });

  protected readonly experienceForm = this.formBuilder.nonNullable.group({
    company: ['', Validators.required],
    role: ['', Validators.required],
    duration: ['', Validators.required],
    highlights: ['', Validators.required],
  });

  protected readonly educationForm = this.formBuilder.nonNullable.group({
    institution: ['', Validators.required],
    degree: ['', Validators.required],
    duration: ['', Validators.required],
    details: ['', Validators.required],
  });

  protected readonly skillForm = this.formBuilder.nonNullable.group({
    title: ['', Validators.required],
    skills: ['', Validators.required],
  });

  protected readonly projectForm = this.formBuilder.nonNullable.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    technologies: ['', Validators.required],
    projectUrl: ['', Validators.required],
    repositoryUrl: ['', Validators.required],
  });

  protected readonly cmsSocialLinks = signal<SocialLink[]>([]);
  protected readonly cmsExperiences = signal<ExperienceItem[]>([]);
  protected readonly cmsEducation = signal<EducationItem[]>([]);
  protected readonly cmsSkills = signal<SkillCategory[]>([]);
  protected readonly cmsProjects = signal<ProjectItem[]>([]);

  constructor() {
    this.authService.isLoggedIn$.subscribe((state) => this.isAdminLoggedIn.set(state));
  }

  ngOnInit(): void {
    this.loadProfile();
    const persistedTheme = localStorage.getItem('portfolio_theme');
    if (persistedTheme === 'dark') {
      this.isDarkMode.set(true);
      document.body.classList.add('dark-mode');
    }
  }

  protected toggleTheme(): void {
    this.isDarkMode.update((value) => !value);
    if (this.isDarkMode()) {
      document.body.classList.add('dark-mode');
      localStorage.setItem('portfolio_theme', 'dark');
    } else {
      document.body.classList.remove('dark-mode');
      localStorage.setItem('portfolio_theme', 'light');
    }
  }

  protected downloadResume(): void {
    window.open(this.profile().resumeUrl, '_blank', 'noopener');
  }

  protected submitContactForm(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      this.feedback.set('Please correct the highlighted fields before submitting.');
      return;
    }

    this.isSubmitting.set(true);
    this.feedback.set('');

    this.contactService
      .sendMessage(this.contactForm.getRawValue())
      .pipe(finalize(() => this.isSubmitting.set(false)))
      .subscribe({
        next: () => {
          this.feedback.set('Thank you. Your message has been sent successfully.');
          this.contactForm.reset();
        },
        error: () => {
          this.feedback.set(
            'Unable to send the message right now. Please try again later or email directly.',
          );
        },
      });
  }

  protected isInvalid(controlName: 'fullName' | 'email' | 'subject' | 'message'): boolean {
    const control = this.contactForm.controls[controlName];
    return control.invalid && (control.dirty || control.touched);
  }

  protected adminLogin(): void {
    if (this.adminLoginForm.invalid) {
      this.adminLoginForm.markAllAsTouched();
      return;
    }
    this.adminLoading.set(true);
    this.authService
      .login(this.adminLoginForm.controls.email.value, this.adminLoginForm.controls.password.value)
      .pipe(finalize(() => this.adminLoading.set(false)))
      .subscribe({
        next: () => {
          this.statusMessage.set('Admin login successful.');
          this.loadMessages();
        },
        error: () => this.statusMessage.set('Admin login failed. Check credentials.'),
      });
  }

  protected adminLogout(): void {
    this.authService.logout();
    this.contactMessages.set([]);
    this.statusMessage.set('Logged out.');
  }

  protected addSocialLink(): void {
    if (this.socialForm.invalid) {
      this.socialForm.markAllAsTouched();
      return;
    }
    this.cmsSocialLinks.update((items) => [...items, this.socialForm.getRawValue()]);
    this.socialForm.reset();
  }

  protected removeSocialLink(index: number): void {
    this.cmsSocialLinks.update((items) => items.filter((_item, i) => i !== index));
  }

  protected addExperience(): void {
    if (this.experienceForm.invalid) {
      this.experienceForm.markAllAsTouched();
      return;
    }
    const value = this.experienceForm.getRawValue();
    this.cmsExperiences.update((items) => [
      ...items,
      {
        company: value.company,
        role: value.role,
        duration: value.duration,
        highlights: value.highlights
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean),
      },
    ]);
    this.experienceForm.reset();
  }

  protected removeExperience(index: number): void {
    this.cmsExperiences.update((items) => items.filter((_item, i) => i !== index));
  }

  protected addEducation(): void {
    if (this.educationForm.invalid) {
      this.educationForm.markAllAsTouched();
      return;
    }
    this.cmsEducation.update((items) => [...items, this.educationForm.getRawValue()]);
    this.educationForm.reset();
  }

  protected removeEducation(index: number): void {
    this.cmsEducation.update((items) => items.filter((_item, i) => i !== index));
  }

  protected addSkillGroup(): void {
    if (this.skillForm.invalid) {
      this.skillForm.markAllAsTouched();
      return;
    }
    const value = this.skillForm.getRawValue();
    this.cmsSkills.update((items) => [
      ...items,
      {
        title: value.title,
        skills: value.skills
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean),
      },
    ]);
    this.skillForm.reset();
  }

  protected removeSkillGroup(index: number): void {
    this.cmsSkills.update((items) => items.filter((_item, i) => i !== index));
  }

  protected addProject(): void {
    if (this.projectForm.invalid) {
      this.projectForm.markAllAsTouched();
      return;
    }
    const value = this.projectForm.getRawValue();
    this.cmsProjects.update((items) => [
      ...items,
      {
        title: value.title,
        description: value.description,
        technologies: value.technologies
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean),
        projectUrl: value.projectUrl,
        repositoryUrl: value.repositoryUrl,
      },
    ]);
    this.projectForm.reset();
  }

  protected removeProject(index: number): void {
    this.cmsProjects.update((items) => items.filter((_item, i) => i !== index));
  }

  protected publishCmsChanges(): void {
    const token = this.authService.getToken();
    if (!token) {
      this.statusMessage.set('Login required.');
      return;
    }

    if (this.cmsProfileForm.invalid) {
      this.cmsProfileForm.markAllAsTouched();
      this.statusMessage.set('Please complete required CMS fields before publishing.');
      return;
    }

    const base = this.profileState();
    const form = this.cmsProfileForm.getRawValue();

    const payload: Profile = {
      ...base,
      name: form.name,
      role: form.role,
      summary: form.summary,
      location: form.location,
      email: form.email,
      phone: form.phone,
      availability: form.availability,
      resumeUrl: form.resumeUrl,
      socialLinks: this.cmsSocialLinks(),
      experiences: this.cmsExperiences(),
      education: this.cmsEducation(),
      skills: this.cmsSkills(),
      projects: this.cmsProjects(),
      settings: {
        darkModeDefault: form.darkModeDefault,
      },
    };

    this.adminLoading.set(true);
    this.profileService
      .updateProfile(payload, token)
      .pipe(finalize(() => this.adminLoading.set(false)))
      .subscribe({
        next: (updated) => {
          this.profileState.set(updated);
          this.populateCmsForms(updated);
          this.statusMessage.set('CMS publish complete. Live profile updated.');
        },
        error: () => this.statusMessage.set('Unable to publish CMS changes.'),
      });
  }

  private loadProfile(): void {
    this.profileService.getProfile().subscribe({
      next: (profile) => {
        this.profileState.set(profile);
        this.populateCmsForms(profile);
        if (profile.settings.darkModeDefault && localStorage.getItem('portfolio_theme') === null) {
          this.isDarkMode.set(true);
          document.body.classList.add('dark-mode');
        }
      },
      error: () => {
        this.populateCmsForms(this.profileState());
      },
    });
  }

  private loadMessages(): void {
    const token = this.authService.getToken();
    if (!token) {
      return;
    }

    this.profileService.getMessages(token).subscribe({
      next: (messages) => this.contactMessages.set(messages),
      error: () => this.statusMessage.set('Unable to load contact messages.'),
    });
  }

  private populateCmsForms(profile: Profile): void {
    this.cmsProfileForm.setValue({
      name: profile.name,
      role: profile.role,
      summary: profile.summary,
      location: profile.location,
      email: profile.email,
      phone: profile.phone,
      availability: profile.availability,
      resumeUrl: profile.resumeUrl,
      darkModeDefault: profile.settings.darkModeDefault,
    });

    this.cmsSocialLinks.set(profile.socialLinks ?? []);
    this.cmsExperiences.set(profile.experiences ?? []);
    this.cmsEducation.set(profile.education ?? []);
    this.cmsSkills.set(profile.skills ?? []);
    this.cmsProjects.set(profile.projects ?? []);
  }
}
