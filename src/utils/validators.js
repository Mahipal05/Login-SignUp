export function validateName(name){
  if(!name) return "Name is required";
  if(!/^[A-Za-z ]+$/.test(name)) return "Only alphabets and spaces allowed";
  return "";
}
export function validateUsername(username){
  if(!username) return "Username is required";
  if(!/^[A-Za-z0-9!@#$%^&*._-]+$/.test(username)) return "Allowed: letters, numbers and !@#$%^&*._- (no spaces)";
  return "";
}
export function validatePassword(password, username){
  if(!password) return "Password is required";
  if(!/^[A-Za-z0-9!@#$%^&*._-]+$/.test(password)) return "Allowed chars: letters, numbers and !@#$%^&*._-";
  if(password.length < 6) return "Password must be at least 6 characters";
  if(username && password === username) return "Password should not be same as username";
  return "";
}
export function validateConfirm(confirm, password){
  if(!confirm) return "Confirm your password";
  if(confirm !== password) return "Passwords do not match";
  return "";
}
export function validateEmail(email){
  if(!email) return "Email is required";
  const gmail = /^[A-Za-z0-9._%+-]+@gmail\.com$/;
  if(!gmail.test(email)) return "Use a valid Gmail address (example@gmail.com)";
  return "";
}
export function validatePhone(phone){
  if(!phone) return "Phone is required";
  const re = /^\+\d{1,3}\s?\d{7,14}$/;
  if(!re.test(phone)) return "Format: +<countrycode> <number>, e.g. +91 9876543210";
  return "";
}
