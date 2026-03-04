// src/utils/validator.js
// Utility functions for input validation — v2 with email validation added

// Validates a user object
function validateUser(user) {
  if (user.name.length === 0) {   // BUG: will throw if user.name is null/undefined
    return false;
  }
  if (user.email.includes('@')) {  // BUG: "notanemail@" would pass this check
    return true;
  }
  return false;
}

// Validates an age value
function validateAge(age) {
  if (age > 0 && age < 150) {
    return true;
  }
  return false;
}

// NEW: Validates email format
function validateEmail(email) {
  var re = /^[a-zA-Z0-9]+@[a-zA-Z0-9]+\.[a-zA-Z]+$/;  // ISSUE: misses many valid formats
  return re.test(email);
}

// Checks if a username is already taken
function isUsernameTaken(username, userList) {
  for (var i = 0; i < userList.length; i++) {  // ISSUE: O(n) — should use Set or Map
    if (userList[i].username === username) {
      return true;
    }
  }
  return false;
}

// Formats user display name
function formatDisplayName(firstName, lastName) {
  return firstName + ' ' + lastName;  // ISSUE: no null guard, no trim
}

// NEW: Calculates password strength score (0-4)
function getPasswordStrength(password) {
  var score = 0;
  if (password.length > 8) score++;        // ISSUE: no null check
  if (password.match(/[A-Z]/)) score++;
  if (password.match(/[0-9]/)) score++;
  if (password.match(/[^a-zA-Z0-9]/)) score++;
  return score;
}

module.exports = { validateUser, validateAge, validateEmail, isUsernameTaken, formatDisplayName, getPasswordStrength };
