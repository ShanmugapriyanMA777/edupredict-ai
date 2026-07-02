import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className="navbar">
        <div className="container">
          <div className="nav-content">
            <div className="logo">
              <span className="logo-icon">🎓</span>
              <span className="logo-text">EduPredict AI</span>
            </div>
            <div className="nav-links">
              <a href="#features">Features</a>
              <a href="#how-it-works">How It Works</a>
              <a href="#pricing">Pricing</a>
              <a href="#testimonials">Testimonials</a>
              <Link href="/login" className="btn-primary">Login</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Predict. Analyze. <span className="gradient-text">Improve. Succeed.</span>
              </h1>
              <p className="hero-subtitle">
                AI-Powered Student Success Prediction & Analytics Platform that helps students achieve their academic goals with data-driven insights.
              </p>
              <div className="hero-buttons">
                <Link href="/register" className="btn-hero-primary">
                  Get Started Free
                </Link>
                <Link href="/login?demo=true" className="btn-hero-secondary">
                  Try Demo
                </Link>
              </div>
              <div className="hero-stats">
                <div className="stat-item">
                  <div className="stat-number">95%</div>
                  <div className="stat-label">Accuracy</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">10K+</div>
                  <div className="stat-label">Students</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">500+</div>
                  <div className="stat-label">Institutions</div>
                </div>
              </div>
            </div>
            <div className="hero-image">
              <div className="dashboard-preview">
                <div className="preview-card">
                  <div className="preview-header">
                    <div className="preview-dot"></div>
                    <div className="preview-dot"></div>
                    <div className="preview-dot"></div>
                  </div>
                  <div className="preview-content">
                    <div className="preview-chart">
                      <div className="chart-bar" style={{height: '60%'}}></div>
                      <div className="chart-bar" style={{height: '80%'}}></div>
                      <div className="chart-bar" style={{height: '70%'}}></div>
                      <div className="chart-bar" style={{height: '90%'}}></div>
                    </div>
                    <div className="preview-stats">
                      <div className="preview-stat success">
                        <span>Predicted Score</span>
                        <strong>85.5%</strong>
                      </div>
                      <div className="preview-stat info">
                        <span>Attendance</span>
                        <strong>92%</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Powerful Features</h2>
            <p className="section-subtitle">Everything you need to predict and improve academic performance</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Score Prediction</h3>
              <p>AI-powered prediction of final scores based on multiple factors with 95% accuracy</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Advanced Analytics</h3>
              <p>Comprehensive analytics dashboard with interactive charts and insights</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⚠️</div>
              <h3>Risk Detection</h3>
              <p>Early identification of at-risk students with personalized alerts</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💡</div>
              <h3>Smart Recommendations</h3>
              <p>Personalized study plans and improvement suggestions based on AI analysis</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📚</div>
              <h3>Study Tracker</h3>
              <p>Track daily study hours, progress, and achieve your academic goals</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3>AI Chatbot</h3>
              <p>24/7 AI assistant for study tips, revision plans, and academic guidance</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3>Gamification</h3>
              <p>Earn badges, maintain streaks, and compete on leaderboards</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔍</div>
              <h3>Explainable AI</h3>
              <p>Understand predictions with feature importance and SHAP analysis</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="how-it-works-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">Get started in 3 simple steps</p>
          </div>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Enter Your Data</h3>
              <p>Input your academic information including study hours, attendance, and previous marks</p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Get AI Predictions</h3>
              <p>Our advanced ML models analyze your data and predict your performance</p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Improve & Succeed</h3>
              <p>Follow personalized recommendations and track your progress to achieve goals</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">What Students Say</h2>
            <p className="section-subtitle">Join thousands of successful students</p>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-rating">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">
                "EduPredict AI helped me identify my weak areas and improve my scores by 20%. The predictions were incredibly accurate!"
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">AS</div>
                <div>
                  <div className="author-name">Arun Sharma</div>
                  <div className="author-role">Engineering Student</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-rating">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">
                "The personalized study plans and AI chatbot made studying more efficient. I achieved my target score!"
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">PK</div>
                <div>
                  <div className="author-name">Priya Kumari</div>
                  <div className="author-role">Medical Student</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-rating">⭐⭐⭐⭐⭐</div>
              <p className="testimonial-text">
                "As a teacher, this platform helps me identify at-risk students early and provide timely support."
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">RV</div>
                <div>
                  <div className="author-name">Dr. Rajesh Verma</div>
                  <div className="author-role">Professor</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="pricing-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Simple Pricing</h2>
            <p className="section-subtitle">Choose the plan that's right for you</p>
          </div>
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3 className="pricing-plan">Free</h3>
              <div className="pricing-price">$0<span>/month</span></div>
              <ul className="pricing-features">
                <li>✅ Basic score prediction</li>
                <li>✅ 5 predictions per month</li>
                <li>✅ Basic analytics</li>
                <li>✅ Study tracker</li>
                <li>❌ AI chatbot</li>
                <li>❌ Advanced analytics</li>
              </ul>
              <Link href="/register" className="btn-pricing">Get Started</Link>
            </div>
            <div className="pricing-card featured">
              <div className="pricing-badge">Most Popular</div>
              <h3 className="pricing-plan">Pro</h3>
              <div className="pricing-price">$9<span>/month</span></div>
              <ul className="pricing-features">
                <li>✅ Unlimited predictions</li>
                <li>✅ Advanced analytics</li>
                <li>✅ AI chatbot</li>
                <li>✅ Personalized recommendations</li>
                <li>✅ Study tracker</li>
                <li>✅ Gamification features</li>
              </ul>
              <Link href="/register" className="btn-pricing">Get Started</Link>
            </div>
            <div className="pricing-card">
              <h3 className="pricing-plan">Enterprise</h3>
              <div className="pricing-price">Custom</div>
              <ul className="pricing-features">
                <li>✅ Everything in Pro</li>
                <li>✅ Custom integrations</li>
                <li>✅ API access</li>
                <li>✅ Dedicated support</li>
                <li>✅ Custom ML models</li>
                <li>✅ White-label solution</li>
              </ul>
              <a href="#contact" className="btn-pricing">Contact Us</a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Get In Touch</h2>
            <p className="section-subtitle">Have questions? We'd love to hear from you</p>
          </div>
          <div className="contact-content">
            <form className="contact-form">
              <div className="form-row">
                <input type="text" placeholder="Your Name" className="form-input" />
                <input type="email" placeholder="Your Email" className="form-input" />
              </div>
              <input type="text" placeholder="Subject" className="form-input" />
              <textarea placeholder="Your Message" className="form-textarea" rows={5}></textarea>
              <button type="submit" className="btn-submit">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3 className="footer-logo">
                <span className="logo-icon">🎓</span>
                EduPredict AI
              </h3>
              <p>Predict. Analyze. Improve. Succeed.</p>
            </div>
            <div className="footer-section">
              <h4>Product</h4>
              <ul>
                <li><a href="#features">Features</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><Link href="/dashboard">Dashboard</Link></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Company</h4>
              <ul>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
                <li><a href="#careers">Careers</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Legal</h4>
              <ul>
                <li><a href="#privacy">Privacy</a></li>
                <li><a href="#terms">Terms</a></li>
                <li><a href="#security">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 EduPredict AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
