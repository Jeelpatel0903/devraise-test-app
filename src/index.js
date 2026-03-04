// src/index.js
const { createUser, getAllUsers } = require('./services/userService');

// Test some users
createUser({ name: 'Jeel', email: 'jeel@example.com', username: 'jeel', firstName: 'Jeel', lastName: 'Dev' });
createUser({ name: 'Test', email: 'test@example.com', username: 'test', firstName: 'Test', lastName: 'User' });

console.log('Users:', getAllUsers());
