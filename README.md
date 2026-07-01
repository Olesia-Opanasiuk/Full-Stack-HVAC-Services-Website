# Full-Stack HVAC Services Website

A responsive business website for a Ukrainian entrepreneur providing HVAC design, installation, automation, and maintenance services.

## Project Overview

This project combines a modern frontend with a custom Node.js backend. Visitors can submit consultation requests through modal contact forms. The form data is validated on the client side, sent to a Node.js server, and automatically forwarded to Telegram using the Telegram Bot API.

The website includes:

* a hero banner with contact details and consultation request forms;
* a "How We Work" section with project stages;
* a "Why Trust Us" section;
* a portfolio and brands slider built with Slick Slider;
* responsive design for desktop, tablet, and mobile devices;
* Telegram notifications for incoming customer inquiries;
* a "back to top" button for improved navigation.

## Technologies

### Frontend

* HTML5
* CSS3
* JavaScript (ES6)
* jQuery
* Slick Slider
* FancyBox

### Backend

* Node.js
* HTTP Module
* dotenv
* Telegram Bot API

## Project Structure

* `index.html` — main landing page.
* `css/main.css` — primary stylesheet.
* `css/jquery.fancybox.min.css` — FancyBox styles.
* `css/iconsfont.css` — icon fonts.
* `js/main.js` — UI interactions, sliders, navigation, and animations.
* `js/formSend.js` — form validation and asynchronous form submission.
* `js/maska.js` — phone input masking.
* `server.js` — Node.js backend server.
* `.env` — environment variables and Telegram credentials.
* `images/` — project assets and portfolio images.
* `slick-1.8.1/` — local Slick Slider library.
* `fancybox-master/` — local FancyBox library.

## Installation and Usage

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file:

```env
TELEGRAM_TOKEN=your_bot_token
TELEGRAM_CHAT_ID=your_chat_id
PORT=3001
```

3. Start the backend server:

```bash
npm start
```

4. Run the frontend using a local development server such as VS Code Live Server.

## How It Works

1. A user opens the consultation form.
2. Client-side JavaScript validates the entered data.
3. The form sends a POST request to the Node.js backend.
4. The backend processes the request.
5. The server sends the inquiry details to a Telegram chat using the Telegram Bot API.
6. The business owner receives the notification instantly in Telegram.

## Features

* Responsive layout
* Modal contact forms
* Client-side form validation
* Phone number validation and masking
* Asynchronous form submission using Fetch API
* Custom Node.js backend
* Telegram Bot integration
* Environment variable management with dotenv
* Protection against duplicate form submissions
* Portfolio carousel with Slick Slider
* Image gallery with FancyBox

## Skills Demonstrated

* Front-End Development
* Back-End Development
* Node.js
* JavaScript (ES6)
* API Integration
* Telegram Bot API
* Form Validation
* Asynchronous Programming
* Responsive Web Design
* Client–Server Communication
