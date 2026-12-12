import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../services/portfolio.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section id="about" class="section about-section">
      <div class="container">
        <div class="section-header">
          <span class="section-tag">Executive Summary</span>
          <h2 class="section-title">Enterprise Web Applications, Built End to End</h2>
          <p class="section-description">Who I am, what I have built, and how I work.</p>
        </div>

        <div class="about-grid">
          <div class="about-card glass-panel">
            <div class="about-card-icon">
              <i class="fa-solid fa-laptop-code"></i>
            </div>
            <h3>Who I Am</h3>
            <p>
              I am <strong>Muhammad Ammar Ahmed</strong>, a <strong>Senior Full Stack .NET Core Developer</strong> based in Islamabad, Pakistan, with 6+ years of experience designing and building enterprise web applications with ASP.NET Core, Angular and Microsoft SQL Server.
            </p>
            <p>
              I have delivered fintech, telecom and government platforms for international clients across <em>Panama, Haiti and Jamaica</em>, supporting user bases from 50 to 1,000+, working with distributed, cross-timezone teams across the project lifecycle in remote, hybrid and onsite settings.
            </p>
            <div class="about-highlights-list">
              <div class="highlight-point">
                <i class="fa-solid fa-circle-check"></i>
                <span>Web API design and microservices architecture with ASP.NET Core.</span>
              </div>
              <div class="highlight-point">
                <i class="fa-solid fa-circle-check"></i>
                <span>Production experience with the <strong>ABP Boilerplate</strong> framework on the Panama Maritime Authority platform.</span>
              </div>
              <div class="highlight-point">
                <i class="fa-solid fa-circle-check"></i>
                <span>Database performance work: stored procedures, query optimization, and a critical Oracle bottleneck diagnosed and resolved on AMP.</span>
              </div>
              <div class="highlight-point">
                <i class="fa-solid fa-circle-check"></i>
                <span>AI-assisted development with GitHub Copilot, ChatGPT and Claude Code to speed up coding, debugging and code reviews.</span>
              </div>
            </div>
          </div>

          <div class="about-card glass-panel">
            <div class="about-card-icon">
              <i class="fa-solid fa-compass-drafting"></i>
            </div>
            <h3>How I Work</h3>
            <div class="principles-grid">
              <div class="principle-box">
                <div class="principle-header">
                  <i class="fa-solid fa-bolt"></i>
                  <h4>Web API Design</h4>
                </div>
                <p>ASP.NET Core Web APIs built for reliable, low-latency communication between frontend and backend.</p>
              </div>

              <div class="principle-box">
                <div class="principle-header">
                  <i class="fa-solid fa-database"></i>
                  <h4>Database Performance</h4>
                </div>
                <p>Stored procedures and query optimization to improve data retrieval and query performance.</p>
              </div>

              <div class="principle-box">
                <div class="principle-header">
                  <i class="fa-solid fa-cubes-stacked"></i>
                  <h4>Modular Architecture</h4>
                </div>
                <p>Microservices, the ABP Boilerplate framework and design patterns for maintainable enterprise applications.</p>
              </div>

              <div class="principle-box">
                <div class="principle-header">
                  <i class="fa-solid fa-users-gear"></i>
                  <h4>Agile Collaboration</h4>
                </div>
                <p>Agile/Scrum delivery and code reviews with distributed, cross-timezone teams.</p>
              </div>
            </div>

            <!-- Quick Meta Details -->
            <div class="about-meta-row">
              <div class="meta-pill">
                <span class="label">Location</span>
                <span class="value">{{ portfolioService.location() }}</span>
              </div>
              <div class="meta-pill">
                <span class="label">Education</span>
                <span class="value">BS Software Engineering (IIUI)</span>
              </div>
              <div class="meta-pill">
                <span class="label">Methodology</span>
                <span class="value">Agile / Scrum & CI/CD</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class AboutComponent {
  readonly portfolioService = inject(PortfolioService);
}
