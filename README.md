# 🧺 FreshFold – Laundry Services Web App

## 📌 Project Overview

FreshFold is a responsive Laundry Services Web Application developed using HTML, CSS, and JavaScript. It allows users to explore laundry services, add services to their cart, calculate the total amount, and book laundry services easily.

## ✨ Features

- Responsive Navigation Bar
- Attractive Hero Section
- Laundry Services Display
- 10 Different Laundry Services
- Add to Cart Functionality
- Remove Item Functionality
- Dynamic Cart Management
- Automatic Total Amount Calculation
- Customer Booking Form
- EmailJS Integration for Email Confirmation
- Newsletter Subscription Section
- Quality Description Section
- Responsive Footer
- Mobile-Friendly Design

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- DOM Manipulation
- EmailJS

## 📂 Project Structure

```text
Laundry-Services/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🚀 How to Run the Project

1. Download or clone the project.
2. Open the project folder in Visual Studio Code.
3. Make sure all files are in the same folder.
4. Open `index.html`.
5. Run the project using Live Server.
6. Browse services and add items to the cart.
7. Fill in the booking form and click Book Now.

## 📧 EmailJS Configuration

To enable email confirmation:

1. Create an account on EmailJS.
2. Configure an Email Service.
3. Create an Email Template.
4. Copy your Public Key, Service ID, and Template ID.
5. Add these credentials inside `script.js`.

Replace the following placeholders:

```javascript
const PUBLIC_KEY = "YOUR_PUBLIC_KEY";
const SERVICE_ID = "YOUR_SERVICE_ID";
const TEMPLATE_ID = "YOUR_TEMPLATE_ID";
```

### Email Template Variables

```text
{{customer_name}}
{{customer_email}}
{{phone_number}}
{{order_details}}
{{total_amount}}
```

**Note:** Real email functionality requires valid EmailJS credentials and a properly configured email template.

## 📌 Future Improvements

- User Authentication
- Online Payment Integration
- Backend Integration
- Database Management
- Order Tracking System
- Admin Dashboard

## 👨‍💻 Author

Developed as a JavaScript DOM and Event Handling Project.

## 📄 License

This project is created for educational and learning purposes.