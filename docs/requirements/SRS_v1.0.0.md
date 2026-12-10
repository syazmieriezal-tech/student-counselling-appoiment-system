# Software Requirements Specification (SRS)
**Project:** Student Counselling Appointment System
**Version:** v1.0.0
**Course:** DEQ3093 Software Configuration Management, Group Assignment 1
**Note:** Sample document created to demonstrate the SCM baseline process.

## 1. Introduction
A web-based system where students request counselling appointments and administrators manage those requests.

## 2. Functional Requirements
- Users (student and administrator) can log in and log out.
- Students can add an appointment request (date, time, purpose).
- Students can update or delete their own pending appointments.
- Administrators can view appointment requests and approve or reject them.

## 3. Non-Functional Requirements
- Security: passwords are stored as hashes and access uses token-based authentication.
- Usability: simple interface for students and administrators.
- Reliability: processed appointments cannot be changed.
- Platform: web browser, Node.js backend, PostgreSQL database.

## 4. User Requirements
- Student: submit and manage appointment requests easily.
- Administrator: review and decide on requests efficiently.
