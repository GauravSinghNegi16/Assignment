# 🚀 PopX React Assignment

🔗 **Live Demo:** https://assignment-murex-beta.vercel.app/

---

## 📌 Overview
This project is a frontend implementation of a mobile-style PopX user flow based on the provided Adobe XD design.  
It includes user authentication screens and basic state management using React.

The goal of this assignment was to create a clean, responsive, and functional UI while maintaining good code structure and usability.

---

## ✨ Features

- 🔹 Welcome Screen  
- 🔹 User Signup (Create Account)  
- 🔹 User Login  
- 🔹 Account Settings Page  
- 🔹 Form validation (basic required fields)  
- 🔹 Navigation using React Router  
- 🔹 LocalStorage-based data persistence  
- 🔹 Mobile app-like UI layout  
- 🔹 Reusable components (Input, Button)

---

## 🧠 Functionality

### 🔸 Signup
- Users can enter their details (name, phone, email, password, company, agency status)
- Data is stored in **localStorage**
- Redirects to Account page after successful submission

### 🔸 Login
- Validates user credentials with stored data
- Successful login redirects to Account page
- Shows alert for invalid credentials

### 🔸 Account Page
- Displays user details dynamically from localStorage
- Includes profile section and additional user info

---

## 🛠️ Tech Stack

- ⚛️ React (Vite)
- 🎨 Tailwind CSS
- 🌐 React Router DOM
- 💾 LocalStorage (for persistence)
- 🚀 Vercel (Deployment)

---


## 🚀 How to Run Locally

```bash
# Clone the repository
git clone https://github.com/your-username/your-repo-name.git

# Navigate to project
cd your-repo-name

# Install dependencies
npm install

# Start development server
npm run dev
