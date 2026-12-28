# Security Specification — Statfield Study Guide

## Data Invariants
1. Every document under `/users/{userId}` and its subcollections (`topicProgress`, `flashcards`, `quizAttempts`) belongs strictly to the authenticated verified user matching `userId`.
2. `ownerId` is immutable on update and must always equal `request.auth.uid`.
3. Every string field is strictly bounded in `.size()`, every ID path variable matches `^[a-zA-Z0-9_-]{1,128}$`, and every array (`weakTopicIds`) is capped (`<= 20` items with element type validation).
4. Timestamps (`createdAt`, `updatedAt`, `completedAt`) must equal `request.time`.
5. Quiz attempts are append-only immutable records (`allow update, delete: if false`).
6. No blanket reads or public PII listings exist anywhere.

## Dirty Dozen Test Payloads
1. Cross-user profile read by another authenticated UID -> DENIED.
2. Unauthenticated write to `/users/u1/topicProgress/bias-variance` -> DENIED.
3. Unverified email user (`email_verified: false`) attempting write -> DENIED.
4. Profile create with spoofed `ownerId` != `request.auth.uid` -> DENIED.
5. Profile create with shadow field `isAdmin: true` -> DENIED.
6. Profile update modifying immutable `createdAt` or `ownerId` -> DENIED.
7. Topic progress create with 10KB `notes` string (> 4000 limit) -> DENIED.
8. Topic progress create with invalid status enum `'hacked'` -> DENIED.
9. Topic progress ID poisoning with 200-char invalid document ID -> DENIED.
10. Quiz attempt update after creation (mutating score) -> DENIED.
11. Quiz attempt with `weakTopicIds` array length 25 (> 20 limit) -> DENIED.
12. Flashcard update modifying `intervalDays` to a string or negative number -> DENIED.
