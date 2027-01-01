# Hostel Management System

A student needs to know which rooms are available. Hostel staff need a way to review each request before allocating a room.

## Request flow

| Stage | Student | Administrator |
| --- | --- | --- |
| Registration | Creates a student record | Reviews student details |
| Availability | Checks vacancies and requests a room | Reviews pending requests |
| Allocation | Receives a room assignment | Manages allocations and tracks payments |
| Stay | Raises a complaint | Follows up on reported issues |

## Implementation

Apache serves the PHP forms. MySQL stores student and allocation records, and phpMyAdmin provides a separate interface for maintaining database tables.

A request and a confirmed allocation represent different decisions. One edge case worth testing is two students requesting the last bed at the same time. A useful acceptance test would verify that only one allocation can succeed and that the other request remains visible for staff review.

[Interactive workflow](https://princemish.github.io/portfolio/#project-02)
