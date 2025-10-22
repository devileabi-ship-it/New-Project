# CareerCraft AI

This is a Next.js starter project for CareerCraft AI, an application built in Firebase Studio. It uses Next.js for the frontend, Genkit for AI-powered features, and Firebase for backend services.

## Getting Started

To get this project up and running on your local machine, follow the steps below.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)
- A Firebase project. If you don't have one, you can create one for free at the [Firebase Console](https://console.firebase.google.com/).

### 1. Set Up Environment Variables

First, you need to configure your environment variables to connect to your Firebase project.

1.  If you don't have one, rename the `.env` file to `.env.local`.
2.  Open `.env.local` and add the following variables.

    ```
    # Firebase Environment Variables
    GEMINI_API_KEY=your_gemini_api_key

    # For legacy firebase.ts (not primary, but good to have)
    NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
    NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
    NEXT_PUBLIC_FIREBASE_APP_ID=your_firebase_app_id
    ```

3.  **How to find these values:**
    *   Go to the [Firebase Console](https://console.firebase.google.com/) and select your project.
    *   Click the **gear icon** next to "Project Overview" and go to **Project settings**.
    *   In the **General** tab, scroll down to the "Your apps" section.
    *   Select your web app (or create one if you haven't).
    *   Under **Firebase SDK snippet**, select the **Config** option.
    *   You will see an object with keys like `apiKey`, `authDomain`, `projectId`, etc. Copy these values and paste them into your `.env.local` file.
    *   You can get your `GEMINI_API_KEY` from the [Google AI Studio](https://aistudio.google.com/app/apikey).

4.  Additionally, update the Firebase configuration in `src/firebase/config.ts` with your project's details to ensure it matches.

### 2. Install Dependencies

Open your terminal in the project root and run the following command to install all the necessary packages:

```bash
npm install
```

### 3. Run the Development Servers

This project requires two separate development servers to be running simultaneously: one for the Next.js web application and one for the Genkit AI flows.

-   **To start the Next.js app**, run:

    ```bash
    npm run dev
    ```

    Your application will be available at `http://localhost:9002`.

-   **To start the Genkit AI server**, open a **new terminal window** and run:

    ```bash
    npm run genkit:dev
    ```

    This will start the Genkit development UI, typically on `http://localhost:4000`, where you can inspect your AI flows.

You're all set! With both servers running, you can now access the application in your browser and start exploring its features.
