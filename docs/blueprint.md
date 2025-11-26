<<<<<<< HEAD
# **App Name**: TeamUp Forge

## Core Features:

- User Profile Creation: Users create detailed profiles including skills, interests, bio, and project preferences.
- AI-Powered Matching: Use AI to analyze user profiles based on their semantic meaning (OpenAI embeddings). Then recommend the best teammate matches to the user. The tool determines if two profiles are a match.
- User Authentication: Secure user authentication using Firebase Authentication.
- Match Score Display: Display the match scores between users.
- Real-time Chat Rooms: Enable real-time communication between matched users using Firestore or Realtime Database.
- Secure Profile Data Storage: Store user profile data securely in Firestore.
- Real-time Team Collaboration: Provide tools and interfaces for real-time team collaboration on projects.

## Style Guidelines:

- Primary color: Soft violet (#B19CD9) to convey a sense of innovation and creativity.
- Background color: Light gray (#F0F0F0) for a clean and modern look.
- Accent color: Soft orange (#FFB347) to highlight key elements and call-to-action buttons.
- Body and headline font: 'Inter', a grotesque-style sans-serif, for a modern, machined, neutral look.
- Use modern, outline-style icons to represent various skills and interests.
- Clean and intuitive layout with a focus on user profile clarity and easy navigation.
- Subtle transitions and animations to enhance user experience.
=======
# **App Name**: CollabX

## Core Features:

- Firebase Authentication: Enable user authentication using Firebase with email/password login and signup. Role selection screen post-signup to categorize users as Student, Organizer, or Professional.
- User Profiles: Store user profiles in a Firestore collection with fields like id, name, email, role, photoURL, bio, skills, interests, xp, level, badges. Provides database structure for the matchmaking system.
- Role-based Dashboards: Redirect users to role-specific dashboards (Student, Organizer, Professional) after login. AuthManager component ensures proper routing based on authentication state and user role.
- Student Matchmaking: Implement a teammate matching algorithm using computeMatchScore() that matches users based on skills, interests and experience. It helps students to discover potential teammates for a Hackathon
- Gamification System: Incorporate XP, levels, and badges based on user activity. Store the user progress in Firestore. Implement XP progress bar and badges (e.g., "First Hackathon," "Top 5% Match").
- Hackathon Chat Rooms: Provide dedicated chat rooms for each hackathon that let users participate. Uses useCollection and useDoc hooks to fetch live messages in real time from Firestore. Ensure only logged-in users can access the chat rooms.
- AI Powered Personalization: AI 'tool' suggests hackathons for users by inspecting the interest list in user's profile.  The AI selects a list of events suitable for the current user.

## Style Guidelines:

- Dark scheme. Primary color: Vibrant violet (#A78BFA) for a modern and collaborative feel, referencing the signup button on the home screen.
- Background color: Dark desaturated purple (#1E1B24).
- Accent color: Electric green (#B4FF4C) to highlight interactive elements, like links and chat bubbles, to reinforce an action-oriented interface.
- Body font: 'Inter', a sans-serif, offering a modern, neutral look suitable for body text.
- Headline font: 'Space Grotesk', a sans-serif, offering a computerized, techy feel.
- Use sharp, geometric icons for a modern, tech-focused feel.
- Subtle animations for loading states and transitions to enhance user experience.
>>>>>>> a54d803110d3e451efddbeab0ea5505a2970431f
