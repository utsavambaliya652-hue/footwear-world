const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function isValidEmail(email) {
  return EMAIL_REGEX.test(String(email || '').trim())
}

export function isValidPassword(password, minLength = 6) {
  return String(password || '').length >= minLength
}

export function isNonEmpty(value) {
  return String(value || '').trim().length > 0
}
