# QueueLess — Product Specification

## Product
QueueLess gives service businesses a simple way to publish availability, accept appointments and manage walk-in queues. Customers can book without installing an app.

## Initial market
Start with one service category and a small pilot of local businesses. The data model should support salons, barbers, clinics and other appointment-based services, but avoid launching every vertical at once.

## MVP journey
Business creates profile → configures services, duration and opening hours → customer chooses service and slot → booking is confirmed → business manages appointments and queue status.

## MVP modules
1. Business owner registration and workspace
2. Business profile and service catalogue
3. Staff/resources and working hours
4. Availability calculation and slot selection
5. Booking creation, cancellation and rescheduling
6. Daily appointment dashboard
7. Walk-in queue with position/status
8. Email notifications and reminders
9. Basic reporting and admin support

## Core data model
User, Business, BusinessMember, StaffResource, Service, BusinessHours, AvailabilityException, Booking, QueueEntry, NotificationLog.

## Scheduling correctness
Store canonical timestamps in UTC and retain business timezone. Prevent double booking using database constraints/transactions, not only frontend checks. Model service duration, buffers, staff availability, breaks and exceptions. Re-check availability at booking commit time.

## Security
Tenant isolation through row-level security. Customers see only their own bookings and public business information. Owners manage only their business. Avoid collecting unnecessary health or sensitive personal information.

## Suggested stack
Next.js, TypeScript, PostgreSQL/Supabase, server-side booking service, Resend, Vitest and Playwright.

## Non-goals for MVP
No payment collection, complex POS, medical records or multi-country tax/accounting features.

## Acceptance criteria
- Concurrent booking attempts cannot reserve the same resource/time.
- Business timezone and daylight-saving edge cases are tested.
- Owners can manage cancellations and queue status.
- Tenant boundaries are verified with automated security tests.
