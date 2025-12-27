function isString(value) {
  return typeof value === "string" || value instanceof String;
}

function isEmail(value) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return isString(value) && emailRegex.test(value);
}

function minLength(value, length) {
  return isString(value) && value.length >= length;
}

function maxLength(value, length) {
  return isString(value) && value.length <= length;
}

function emailExists(email, userDatabase) {
  return userDatabase.some((user) => user.email === email);
}

module.exports = {
  isString,
  isEmail,
  minLength,
  maxLength,
  emailExists,
};
