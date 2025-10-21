# **App Name**: CareerCraft AI

## Core Features:

- User Authentication and Roles: Secure authentication system with distinct roles (Admin, HR, Candidate) managed via Firebase Auth and Firestore, enabling role-based access control.
- Resume Upload and AI Analysis: Upload resumes in PDF/DOCX format, parse them using a server-side function and extract key information to assess ATS and authenticity scores using the Gemini API as a tool; present scores and enhancement tips.
- AI-Powered Resume Editor with Templates: Offer a resume editor with pre-built templates stored as JSON files; pre-fill the resume based on extracted data and provide AI-driven enhancements for resume sections via a Gemini-based tool, displayed for comparison.
- Intelligent Job Recommendation Engine: Recommend 4-5 personalized job matches by analyzing resume data with a Gemini-based tool; factor in accessibility preferences if the candidate indicates that they are disabled.
- HR Application Review Portal: Dedicated HR dashboard with charts visualizing application data fetched from Firestore, and functionality to approve or reject applications, triggering email and web notifications.
- AI Mock Test Generator: AI tool powered by Gemini that generates dynamic mock interview questions tailored to the user's resume keywords and job type, tracks results and delivers scores.
- Real-time Notifications and Email Integration: Use Firebase Cloud Messaging to deliver real-time notifications, and Firebase Cloud Functions to send emails for application status updates, OTP verification, and account registration.

## Style Guidelines:

- Primary color: Use a saturated blue (#29ABE2) to convey trust, professionalism, and forward-thinking.
- Background color: Light desaturated blue (#E0F7FA) for a clean and calming interface.
- Accent color: Yellow-orange (#F9A825) to draw attention to important interactive elements and CTAs.
- Body text: 'Inter' sans-serif font for a modern, machined look and excellent readability.
- Headline text: 'Space Grotesk' sans-serif font for headlines and short amounts of text.
- Code font: 'Source Code Pro' for displaying code snippets.
- Consistent and professional icon set (ShadCN/UI) across the platform. Use line icons for a modern look.
- Use a consistent grid-based layout with clear visual hierarchy. Leverage ShadCN cards, progress rings, badges, and motion transitions for engagement.
- Subtle animations (Framer Motion) on state changes and transitions to enhance user experience without being distracting.