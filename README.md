# Expense Tracker 

Expense Tracker is a full-stack web application designed to simplify shared expense management. It allows users to create groups, record expenses, track individual balances, and easily understand who owes whom.

Built using **Next.js, Convex, Clerk, Inngest, and Tailwind CSS**, the application provides secure authentication, real-time data synchronization, and a modern responsive user experience.

---

# Key Features

## Group Management

Create groups for friends, roommates, trips, events, or teams and manage shared expenses in one place.

## Expense Management

Add expenses by entering the amount, description, payer, and how the expense should be divided among group members.

## Automatic Balance Calculation

Balances are calculated automatically, making it easy to identify how much each member owes or should receive.

## Secure Authentication

User registration, login, and account management are handled securely using Clerk.

## Real-Time Data Synchronization

Convex provides real-time updates, ensuring expense and balance information stays synchronized across users.

## Background Processing

Inngest is used to handle background jobs and event-driven workflows.

## Modern User Interface

Tailwind CSS provides a clean, responsive, and user-friendly interface.

---

##  Technologies Used

| Technology   | Usage                                                     |
| ------------ | --------------------------------------------------------- |
| Next.js      | Frontend development and App Router                       |
| Convex       | Backend services, database, and real-time synchronization |
| Clerk        | Authentication and user management                        |
| Inngest      | Background jobs and event-driven workflows                |
| Tailwind CSS | Responsive UI design and styling                          |

---

##  Running the Project Locally

## Requirements

Before starting the project, make sure you have:

* Node.js version 18 or above
* npm installed
* A Convex account
* A Clerk account



##  Project Organization

```text
splitr/
│
├── app/
│   ├── api/
│   │   └── inngest/
│   ├── expenses/
│   │   └── new/
│   └── layout.js
│
├── convex/
│   ├── groups.js
│   └── schema.js
│
├── lib/
│   └── inngest/
│       └── client.js
│
├── public/
│   └── logos/
│
├── .env.local
├── package.json
└── README.md
```

### Main Directories

**`app/`**
Contains application pages, routes, layouts, and API endpoints using the Next.js App Router.

**`convex/`**
Contains the database schema and backend functions responsible for groups, expenses, and balance calculations.

**`lib/inngest/`**
Contains the configuration required for background jobs and event-driven functions.

**`public/`**
Stores static resources such as logos and images.

---


##  Future Improvements

Possible features that can be added in future versions include:

* Direct expense settlement between users
* Email and in-app payment reminders
* Expense categories and spending analytics
* Receipt image uploads
* Multiple currency support
* Group activity history
* Monthly expense reports
* Exporting expense data
* Payment gateway integration

---

##  License

This project is intended for educational and development purposes.
