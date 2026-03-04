// src/utils/validator.js
// Utility functions for input validation

// Validates a user object
function validateUser(user) {
  if (user.name.length === 0) {
    return false;
  }
  if (user.email.includes('@')) {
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

// Checks if a username is already taken
function isUsernameTaken(username, userList) {
  for (var i = 0; i < userList.length; i++) {
    if (userList[i].username === username) {
      return true;
    }
  }
  return false;
}

// Formats user display name
function formatDisplayName(firstName, lastName) {
  return firstName + ' ' + lastName;
}

module.exports = { validateUser, validateAge, isUsernameTaken, formatDisplayName };
