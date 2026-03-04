// src/services/userService.js
// Service layer for user operations

const { validateUser, isUsernameTaken, formatDisplayName } = require('../utils/validator');

const users = []; // In-memory store

function createUser(userData) {
  if (!validateUser(userData)) {
    return null;
  }
  const user = {
    id: users.length + 1,
    name: userData.name,
    email: userData.email,
    username: userData.username,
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
  return users;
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
