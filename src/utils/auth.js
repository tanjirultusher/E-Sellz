// Utility function to check if user is authenticated
export function isAuthenticated() {
  if (typeof window === 'undefined') return false;
  
  const cookies = document.cookie.split(';');
  const authCookie = cookies.find(cookie => cookie.trim().startsWith('auth='));
  
  return authCookie && authCookie.includes('true');
}

// Get user email from cookies
export function getUserEmail() {
  if (typeof window === 'undefined') return null;
  
  const cookies = document.cookie.split(';');
  const emailCookie = cookies.find(cookie => cookie.trim().startsWith('userEmail='));
  
  if (emailCookie) {
    return emailCookie.split('=')[1];
  }
  return null;
}

// Logout function
export function logout() {
  document.cookie = 'auth=; path=/; max-age=0';
  document.cookie = 'userEmail=; path=/; max-age=0';
  
  // Trigger storage event to notify other components
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('storage'));
  }
}
