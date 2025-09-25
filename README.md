# FoodieFinds - Recipe Sharing App

This is a full-stack recipe sharing application built with React and powered entirely by the Manifest backend.

## Features

- **User Authentication**: Secure user sign-up and login managed by Manifest.
- **Recipe Management**: Authenticated users can create, view, update, and delete their own recipes.
- **Image Uploads**: Recipe images are handled by Manifest's built-in file storage.
- **Role-Based Access**: Users can only manage their own recipes, while admins have full access.
- **Public Recipe Feed**: All published recipes are visible to logged-in users on the dashboard.

## Getting Started

### Prerequisites

- Node.js and npm
- A Manifest account

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd <repository-name>
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up Manifest:**
    - Deploy this project's `manifest.yml` to your Manifest account.
    - Find your App ID in the Manifest dashboard.
    - Create a `.env.local` file in the project root and add your App ID:
      ```
      VITE_APP_ID=your-manifest-app-id
      ```

4.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

## Admin Access

- The Manifest backend automatically provides a full admin panel at `/admin`.
- Default credentials: `admin@manifest.build` / `admin`
- From the admin panel, you can manage users, recipes, reviews, and access policies.