# Week 3 Security Final App

This project is created for Week 3 of the Cybersecurity Internship task.

## Week 3 Features

- Basic penetration testing support using Nmap/browser-based testing
- Winston logging to `security.log`
- Final security checklist
- Final report template
- Secure user management app with validator, bcrypt, jsonwebtoken, Helmet, and parameterized SQL queries

## Setup

```powershell
cd "D:\OneDrive\Desktop\week3-security-final-app"
npm.cmd install
copy .env.example .env
npm.cmd start
```

Open:

```text
http://localhost:3000
```

Default admin login:

```text
Username: admin
Password: Admin@12345
```

## Week 3 Testing Commands

```powershell
nmap --version
nmap -sV -p 3000 localhost
type security.log
node scripts-read-log.js
```

## Browser-Based Testing

XSS test in Name field:

```html
<script>alert('XSS');</script>
```

SQL Injection test in username field:

```text
admin' OR '1'='1' --
```

Unauthorized access test:

```text
http://localhost:3000/profile
```
