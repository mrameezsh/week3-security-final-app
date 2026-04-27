# Week 3 Advanced Security and Final Reporting

## Intern Information
- Name: Muhammad Rameez Sheikh
- Domain: Cyber Security
- DHC ID: DHC-1518
- Organization: DevelopersHub Corporation

## Project Information
- Project Name: Week 3 Security Final App
- Testing URL: http://localhost:3000
- Main File: server.js
- Logging File: security.log

## Objective
The objective of Week 3 was to perform basic penetration testing, set up security logging, create a final security checklist, and prepare the project for final submission.

## 1. Basic Penetration Testing
Basic penetration testing was performed using Nmap and browser-based testing.

### Nmap Scan
Command used:

```bash
nmap -sV -p 3000 localhost
```

Expected result:

```text
3000/tcp open http
```

### Browser-Based Testing

| Test | Payload / Action | Expected Result | Actual Result |
|---|---|---|---|
| XSS Test | `<script>alert('XSS');</script>` | Script should not execute | To be added |
| SQL Injection Test | `admin' OR '1'='1' --` | Login should fail | To be added |
| Unauthorized Access | Open `/profile` without login | Redirect to login | To be added |

## 2. Winston Logging Setup
Winston was added to log important security events in `security.log`.

Events logged:
- Application start
- Failed login attempts
- Successful login
- Signup success
- Signup validation failure
- Logout
- Missing or invalid authentication token
- Profile view

## 3. Security Checklist
A final security checklist was created in `FINAL_SECURITY_CHECKLIST.md`.

## 4. Evidence Screenshots

| Screenshot | Description |
|---|---|
| screenshots/01-home.png | Week 3 app home page |
| screenshots/02-security-status.png | Security status page |
| screenshots/03-security-log.png | Winston security log output |
| screenshots/04-nmap-port-3000.png | Nmap scan result |
| screenshots/05-browser-xss-test.png | XSS test after fixes |
| screenshots/06-browser-sql-test.png | SQL Injection test after fixes |
| screenshots/07-unauthorized-access-test.png | Unauthorized access test |

## 5. Final Submission
The final submission includes:
1. Recorded video explanation.
2. GitHub repository link.
3. Final report document.

## Conclusion
During Week 3, basic penetration testing was performed using Nmap and browser-based testing. Winston logging was configured to record important security events in `security.log`. A final security checklist was created to document best practices, and the project was prepared for final submission with code, README, screenshots, reports, and video explanation.
