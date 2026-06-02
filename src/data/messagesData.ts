import { Directory } from "../types";

export const initialDirectories: Directory[] = [
  {
    id: "you",
    title: "You",
    icon: "🌟",
    description: "Personal reminders and self notes",
    color: "#6C63FF",
    messages: [
      { id: "you-1", text: "Believe in yourself and keep moving forward.", time: "Today" },
      { id: "you-2", text: "Finish mobile programming exercise before the deadline.", time: "Today" },
      { id: "you-3", text: "Drink water and take a short break.", time: "Morning" },
      { id: "you-4", text: "Review the README before final submission.", time: "Evening" }
    ]
  },
  {
    id: "home",
    title: "Home",
    icon: "🏠",
    description: "Daily home tasks and updates",
    color: "#00A896",
    messages: [
      { id: "home-1", text: "Buy groceries after class.", time: "Today" },
      { id: "home-2", text: "Clean the study table.", time: "Weekend" },
      { id: "home-3", text: "Pay the phone bill.", time: "Tomorrow" },
      { id: "home-4", text: "Prepare lunch for tomorrow.", time: "Night" }
    ]
  },
  {
    id: "love",
    title: "Love",
    icon: "💌",
    description: "Kind messages and caring notes",
    color: "#EF476F",
    messages: [
      { id: "love-1", text: "Send a kind message to someone you care about.", time: "Today" },
      { id: "love-2", text: "Remember small efforts matter.", time: "Today" },
      { id: "love-3", text: "Appreciate people who support you.", time: "Evening" },
      { id: "love-4", text: "Share good news with loved ones.", time: "Weekend" }
    ]
  },
  {
    id: "family",
    title: "Family",
    icon: "👨‍👩‍👧",
    description: "Family reminders and conversations",
    color: "#F77F00",
    messages: [
      { id: "family-1", text: "Call family in the evening.", time: "Today" },
      { id: "family-2", text: "Send photos from the recent event.", time: "Tomorrow" },
      { id: "family-3", text: "Ask about everyone’s health.", time: "Evening" },
      { id: "family-4", text: "Plan a video call for the weekend.", time: "Weekend" }
    ]
  },
  {
    id: "friends",
    title: "Friends",
    icon: "🫶",
    description: "Friendship plans and casual messages",
    color: "#118AB2",
    messages: [
      { id: "friends-1", text: "Reply to group chat messages.", time: "Today" },
      { id: "friends-2", text: "Plan coffee with friends.", time: "Weekend" },
      { id: "friends-3", text: "Share assignment update with group.", time: "Today" },
      { id: "friends-4", text: "Wish your friend good luck for the test.", time: "Morning" }
    ]
  },
  {
    id: "school",
    title: "School",
    icon: "🎓",
    description: "Class, assignment, and study messages",
    color: "#8338EC",
    messages: [
      { id: "school-1", text: "Complete Exercise 3 React Native app.", time: "Today" },
      { id: "school-2", text: "Take screenshots for README.pdf.", time: "Today" },
      { id: "school-3", text: "Upload project to GitHub.", time: "Tomorrow" },
      { id: "school-4", text: "Create ZIP file for D2L submission.", time: "Final Step" }
    ]
  }
];
