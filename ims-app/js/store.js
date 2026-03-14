// Define the initial global state
const INITIAL_STATE = {
  user: null, // { id: 1, name: 'Admin', role: 'Manager' }
  products: [],
  locations: [{ id: 1, name: 'Main Warehouse' }, { id: 2, name: 'Production Floor' }],
  movements: [], 
};

// Initialize DB if not exists
export function initStore() {
  const db = localStorage.getItem('ims_db');
  if (!db) {
    localStorage.setItem('ims_db', JSON.stringify(INITIAL_STATE));
  }
}

export function getState() {
  return JSON.parse(localStorage.getItem('ims_db'));
}

export function setState(newState) {
  const state = getState();
  const updatedState = { ...state, ...newState };
  localStorage.setItem('ims_db', JSON.stringify(updatedState));
  // Dispatch custom event so app can react
  window.dispatchEvent(new CustomEvent('ims_state_changed', { detail: updatedState }));
}

// Auth helpers
export function login(email, password) {
  // Mock login: any email works for demo, password '123'
  if (password === '123') {
    const user = { id: Date.now(), email, name: email.split('@')[0], role: 'Inventory Manager' };
    setState({ user });
    return { success: true, user };
  }
  return { success: false, error: 'Invalid credentials. Use password "123".' };
}

export function signup(name, email, password) {
  const user = { id: Date.now(), email, name, role: 'Warehouse Staff' };
  setState({ user });
  return { success: true, user };
}

export function logout() {
  setState({ user: null });
}

export function requestOtp(email) {
  // Mock OTP request
  return { success: true, message: 'OTP sent to ' + email };
}

export function resetPasswordOtp(email, otp, newPassword) {
  // Mock OTP verify
  if (otp === '0000') {
    return { success: true, message: 'Password reset successfully' };
  }
  return { success: false, error: 'Invalid OTP. Use "0000".' };
}

export function getUser() {
  return getState().user;
}
