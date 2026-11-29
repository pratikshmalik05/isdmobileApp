# 📱 ISD Pulse — Cross-Platform Mobile App

> A modern, responsive productivity, agenda, and task management mobile application built with **React Native**, **Expo (SDK 58)**, and **TypeScript**.

[![Live Demo](https://img.shields.io/badge/Live_Demo-isd--mobile--app.vercel.app-6366F1?style=for-the-badge&logo=vercel&logoColor=white)](https://isd-mobile-app.vercel.app/)
[![Expo](https://img.shields.io/badge/Expo-SDK_58-000020?style=for-the-badge&logo=expo&logoColor=white)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React_Native-0.88-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

---

## 🚀 Live Demo

Try the live web app in your browser on desktop or mobile:  
👉 **[https://isd-mobile-app.vercel.app/](https://isd-mobile-app.vercel.app/)**

---

## ✨ Features

### 1. 📊 Overview & Dashboard
- **Daily Focus Hero Card**: Shows real-time task progress and quick action to create new tasks.
- **Key Metrics Grid**: Tracks completion percentage rate, active daily streak, and in-progress items.
- **Priority Tasks Preview**: Quick-check top pending items directly from the home screen.
- **Today's Schedule**: Preview upcoming meetings, sessions, and workshop events.

### 2. 📝 Tasks & Task Management
- **Search & Filter**: Real-time keyword search across task titles and descriptions.
- **Category Chips**: Filter tasks by tags (`Work`, `Study`, `Personal`, `Health`, `Urgent`).
- **Status Segments**: Toggle between `All`, `Pending`, and `Completed` items.
- **Interactive Checkboxes**: Toggle task completion with visual strikethrough and status updates.
- **Delete Support**: Remove tasks with native confirmation alerts.

### 3. 📅 Interactive Agenda & Schedule
- **Calendar Day-Picker**: Horizontal scrollable day strip (Monday through Sunday).
- **Timeline Nodes**: Visual connected node indicators with color-coded category tags.
- **Event Details**: Session durations, times, meeting locations, and labels.

### 4. 👤 Profile & App Preferences
- **Theme Switcher**: Instant toggle between **Dark Mode** and **Light Mode** with accessible color schemes.
- **Notification & Sync Controls**: Simulated switches for reminders and cloud synchronization.
- **Cache Management**: One-tap cache and sync reset.

### 5. ➕ Bottom Sheet Task Creator
- Modal to create tasks with title, description, category selection, priority rating (`Low`, `Medium`, `High`), and due dates.

---

## 🛠️ Tech Stack

- **Framework**: [React Native](https://reactnative.dev/) (via [Expo](https://expo.dev/))
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict type checking)
- **Icons**: [@expo/vector-icons](https://icons.expo.fyi/) (Ionicons)
- **Web Engine**: [react-native-web](https://necolas.github.io/react-native-web/)
- **Deployment**: [Vercel](https://vercel.com/)

---

## 📂 Project Structure

```text
isdmobileApp/
├── assets/                  # App icons, splash screens, and favicons
├── src/
│   ├── components/
│   │   ├── AddTaskModal.tsx # Bottom sheet modal for creating tasks
│   │   ├── DashboardView.tsx# Dashboard screen & progress metrics
│   │   ├── Header.tsx       # Top bar with theme toggle & notifications
│   │   ├── ProfileView.tsx  # User profile & preference settings
│   │   ├── ScheduleView.tsx # Day agenda timeline
│   │   ├── TabBar.tsx       # Bottom navigation tab bar
│   │   └── TasksView.tsx    # Filterable task list & search
│   ├── data/
│   │   └── mockData.ts      # Initial tasks & schedule events
│   ├── theme/
│   │   └── colors.ts        # Light and Dark color palettes
│   └── types/
│       └── index.ts         # TypeScript interfaces & types
├── App.tsx                  # Root app coordinator & navigation state
├── app.json                 # Expo mobile configuration
├── vercel.json              # Vercel deployment configuration
├── package.json             # Dependencies & scripts
└── tsconfig.json            # TypeScript configuration
```

---

## 🏃 Getting Started Locally

### 1. Clone the repository
```bash
git clone https://github.com/pratikshmalik05/isdmobileApp.git
cd isdmobileApp
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
# Start development menu
npx expo start

# Preview in web browser
npm run web

# Run on iOS simulator (Mac required)
npm run ios

# Run on Android emulator
npm run android
```

### 4. Test on a Physical Phone (Expo Go)
1. Install **Expo Go** on your iPhone or Android phone.
2. Run `npx expo start` in your terminal.
3. Scan the QR code displayed in your terminal with your phone camera or the Expo Go app.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).
