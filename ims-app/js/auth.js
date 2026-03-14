import { login, signup, requestOtp, resetPasswordOtp } from './store.js';

export function renderLogin() {
  return `
    <div class="auth-container">
      <div class="glass-panel auth-card">
        <h2 class="page-title" style="margin-bottom: 0.5rem">Welcome back</h2>
        <p style="color: var(--text-muted); margin-bottom: 2rem;">Sign in to your IMS account</p>
        
        <form id="loginForm">
          <div class="form-group">
            <label class="form-label" for="email">Email</label>
            <input type="email" id="email" class="form-input" placeholder="admin@ims.com" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="password">Password</label>
            <input type="password" id="password" class="form-input" placeholder="Use 123 for demo" required>
          </div>
          
          <div style="display: flex; justify-content: flex-end; margin-bottom: 1.5rem">
            <a href="#forgot" style="font-size: 0.875rem; color: var(--primary-600); font-weight: 500;">Forgot password?</a>
          </div>
          
          <button type="submit" class="btn btn-primary btn-block">Sign In</button>
        </form>
        
        <p style="text-align: center; margin-top: 1.5rem; font-size: 0.875rem; color: var(--text-muted);">
          Don't have an account? <a href="#signup" style="color: var(--primary-600); font-weight: 500;">Sign up</a>
        </p>
      </div>
    </div>
  `;
}

export function handleLoginEvents() {
  const form = document.getElementById('loginForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('email').value;
      const pwd = document.getElementById('password').value;
      const res = login(email, pwd);
      
      if (res.success) {
        window.location.hash = '#dashboard';
      } else {
        alert(res.error);
      }
    });
  }
}

export function renderSignup() {
  return `
    <div class="auth-container">
      <div class="glass-panel auth-card">
        <h2 class="page-title" style="margin-bottom: 0.5rem">Create Account</h2>
        <p style="color: var(--text-muted); margin-bottom: 2rem;">Join IMS for streamlined inventory</p>
        
        <form id="signupForm">
          <div class="form-group">
            <label class="form-label" for="nameSignup">Full Name</label>
            <input type="text" id="nameSignup" class="form-input" placeholder="John Doe" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="emailSignup">Email</label>
            <input type="email" id="emailSignup" class="form-input" placeholder="john@ims.com" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="passwordSignup">Password</label>
            <input type="password" id="passwordSignup" class="form-input" placeholder="Minimum 6 characters" required>
          </div>
          
          <button type="submit" class="btn btn-primary btn-block" style="margin-top: 1rem;">Sign Up</button>
        </form>
        
        <p style="text-align: center; margin-top: 1.5rem; font-size: 0.875rem; color: var(--text-muted);">
          Already have an account? <a href="#login" style="color: var(--primary-600); font-weight: 500;">Sign in</a>
        </p>
      </div>
    </div>
  `;
}

export function handleSignupEvents() {
  const form = document.getElementById('signupForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('nameSignup').value;
      const email = document.getElementById('emailSignup').value;
      const pwd = document.getElementById('passwordSignup').value;
      const res = signup(name, email, pwd);
      
      if (res.success) {
        window.location.hash = '#dashboard';
      }
    });
  }
}

export function renderForgot() {
  return `
    <div class="auth-container">
      <div class="glass-panel auth-card">
        <h2 class="page-title" style="margin-bottom: 0.5rem">Reset Password</h2>
        <p style="color: var(--text-muted); margin-bottom: 2rem;">Enter your email to receive an OTP.</p>
        
        <form id="forgotForm">
          <div class="form-group">
            <label class="form-label" for="emailForgot">Email</label>
            <input type="email" id="emailForgot" class="form-input" placeholder="admin@ims.com" required>
          </div>
          <button type="submit" class="btn btn-primary btn-block">Send OTP</button>
        </form>
        
        <form id="resetForm" class="hidden" style="margin-top: 1.5rem">
          <p style="font-size: 0.875rem; color: var(--success); margin-bottom: 1rem;" id="otpMessage"></p>
          <div class="form-group">
            <label class="form-label" for="otp">OTP Code</label>
            <input type="text" id="otp" class="form-input" placeholder="Use 0000 for demo" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="newPassword">New Password</label>
            <input type="password" id="newPassword" class="form-input" required>
          </div>
          <button type="submit" class="btn btn-primary btn-block">Reset Password</button>
        </form>

        <p style="text-align: center; margin-top: 1.5rem; font-size: 0.875rem; color: var(--text-muted);">
          Back to <a href="#login" style="color: var(--primary-600); font-weight: 500;">Login</a>
        </p>
      </div>
    </div>
  `;
}

export function handleForgotEvents() {
  const forgotForm = document.getElementById('forgotForm');
  const resetForm = document.getElementById('resetForm');
  
  if (forgotForm) {
    forgotForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('emailForgot').value;
      const res = requestOtp(email);
      if (res.success) {
        document.getElementById('otpMessage').textContent = res.message;
        forgotForm.classList.add('hidden');
        resetForm.classList.remove('hidden');
      }
    });
  }

  if (resetForm) {
    resetForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('emailForgot').value;
      const otp = document.getElementById('otp').value;
      const newPwd = document.getElementById('newPassword').value;
      
      const res = resetPasswordOtp(email, otp, newPwd);
      if (res.success) {
        alert(res.message);
        window.location.hash = '#login';
      } else {
        alert(res.error);
      }
    });
  }
}
