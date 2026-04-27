# Final Security Checklist

## Input Validation
- [x] Username is validated.
- [x] Email format is validated.
- [x] Password length is checked.
- [x] Name length is checked.
- [x] Malicious input is sanitized.

## XSS Protection
- [x] User-controlled input is escaped.
- [x] XSS payload does not execute.
- [x] EJS output uses safe rendering.

## SQL Injection Protection
- [x] SQL queries use parameterized placeholders.
- [x] Login bypass payload is rejected.
- [x] User input is not directly concatenated into SQL queries.

## Password Security
- [x] Passwords are hashed using bcrypt.
- [x] Plaintext passwords are not displayed.
- [x] Plaintext passwords are not stored in the database.

## Authentication
- [x] JWT authentication is implemented.
- [x] JWT token has an expiry.
- [x] Protected profile route requires authentication.
- [x] Invalid or missing token redirects to login.

## HTTP Security Headers
- [x] Helmet.js is enabled.
- [x] Security headers are present in browser response.
- [x] Content-Security-Policy is enabled.
- [x] X-Content-Type-Options is enabled.

## Logging
- [x] Winston logging is configured.
- [x] security.log file is generated.
- [x] Application start event is logged.
- [x] Failed login attempts are logged.
- [x] Successful login events are logged.
- [x] Signup events are logged.
- [x] Logout events are logged.
- [x] Unauthorized access attempts are logged.

## Penetration Testing
- [ ] Nmap scan performed on localhost port 3000.
- [ ] Browser-based XSS test performed.
- [ ] Browser-based SQL Injection test performed.
- [ ] Unauthorized access test performed.

## Final Submission
- [ ] GitHub repository contains code and README.
- [ ] Screenshots are added.
- [ ] Week 3 report completed.
- [ ] Video explanation recorded.
