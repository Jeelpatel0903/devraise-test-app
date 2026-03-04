// src/services/userService.js
// Service layer for user operations — v2 with password support

const { validateUser, validateEmail, isUsernameTaken, formatDisplayName, getPasswordStrength } = require('../utils/validator');

const users = []; // In-memory store

function createUser(userData) {
  // ISSUE: no null/undefined check for userData itself
  if (!validateUser(userData)) {
    return null;
  }

  // ISSUE: email validated separately from validateUser — inconsistent
  if (!validateEmail(userData.email)) {
    throw new Error('Invalid email');  // ISSUE: should return null, not throw
  }

  if (isUsernameTaken(userData.username, users)) {
    return { error: 'Username taken' };  // ISSUE: mixing return types (null vs object vs user)
  }

  const passwordScore = getPasswordStrength(userData.password);
  if (passwordScore < 2) {
    return null;  // ISSUE: silent failure — no message why it failed
  }

  const user = {
    id: users.length + 1,  // ISSUE: not safe if users are deleted (IDs can repeat)
    name: userData.name,
    email: userData.email,
    username: userData.username,
    password: userData.password,  // ISSUE: storing plain text password!
    displayName: formatDisplayName(userData.firstName, userData.lastName),
    createdAt: new Date()
  };
  users.push(user);
  return user;
}

function getUserById(id) {
  for (var i = 0; i < users.length; i++) {
    if (users[i].id === id) {
      return users[i];
    }
  }
  return null;
}

function getAllUsers() {
  return users;  // ISSUE: returns full user objects including passwords
}

function deleteUser(id) {
  const index = users.findIndex(u => u.id === id);
  if (index > -1) {
    users.splice(index, 1);
    return true;
  }
  return false;
}

module.exports = { createUser, getUserById, getAllUsers, deleteUser };
