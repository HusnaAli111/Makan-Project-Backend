
# Makan – Backend

## About the Project

Makan is a food discovery and pickup-ordering website that connects customers with local food businesses, including restaurants, cafés, and home-based businesses.

The backend handles the application's data, user authentication, business management, food items, categories, and customer orders.


## Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend framework used to create API routes.
- **MongoDB** – NoSQL database used to store application data.
- **Mongoose** – Used to create models and interact with MongoDB.

## Main Features

### 1. User Authentication

- User registration and login.
- Different user roles: Customer, Seller, and Admin.
- JWT-based authentication.
- Protected routes for authorized users.

### 2. Business Management

- Sellers can create and manage their businesses.
- New businesses require admin approval.
- Admins can view, approve, and delete businesses.
- Customers can browse approved businesses.

### 3. Food Item Management

- Sellers can add, view, update, and delete food items.
- Food items are connected to their respective businesses.
- Sellers can manage their own food items.

### 4. Category Management

- Admins can create, view, update, and delete food categories.
- Food items can be assigned to categories.

### 5. Order Management

- Customers can place pickup orders.
- Sellers can view incoming orders.
- Sellers can update order statuses.

Order statuses include:

- Pending
- Accepted
- Rejected
- Preparing
- Ready for Pickup
- Collected

## Database Models

| Model | Description |
|---|---|
| User | Stores user information and roles. |
| Business | Stores business information and approval status. |
| FoodItem | Stores food details, prices, images, and categories. |
| Category | Stores food categories. |
| Order | Stores customer orders and order details. |



### Main Business Operations

| Method | Endpoint | Description |
|---|---|---|
| POST | `/businesses` | Create a business. |
| GET | `/businesses` | Get approved businesses. |
| GET | `/businesses/my-business` | Get the seller's business. |
| GET | `/businesses/admin/all` | Get all businesses for admin. |
| PUT | `/businesses/approve/:id` | Approve a business. |
| PUT | `/businesses/:id` | Update a business. |
| DELETE | `/businesses/:id` | Delete a business. |

## Installation and Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
```

### 2. Navigate to the Backend Folder

```bash
cd backend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the backend root directory.

Add the required environment variables:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Make sure the variable names match those used in your backend code.

### 5. Run the Backend Server

```bash
npm run dev
```

Use the development command configured in your `package.json`.

The backend should run locally on:

`http://localhost:3000`

## Authentication and Authorization

Makan uses JWT (JSON Web Token) to authenticate users.

After logging in, the user receives a token. Protected API requests use this token in the Authorization header:

```text
Authorization: Bearer <token>
```

The backend uses authentication middleware to verify the token and control access to protected routes based on the user's role and permissions.

## Order Workflow

The order process follows these steps:

1. The customer selects food items and places a pickup order.
2. The order is created with a Pending status.
3. The seller can accept or reject the order.
4. If accepted, the seller updates the status to Preparing.
5. The seller changes the status to Ready for Pickup.
6. Once the customer collects the order, the seller marks it as Collected.

## Future Improvements

The following features could be added to improve Makan in the future:

- **Online Payments:** Allow customers to pay for their orders through the website.
- **Delivery Option:** Introduce delivery services in addition to pickup.
- **Customer Reviews and Ratings:** Allow customers to review businesses and rate their food.
- **Location-Based Search:** Help customers discover businesses based on their current location.
- **Notifications:** Notify customers when their order status changes.
- **Advanced Search and Filters:** Allow customers to find food using additional filters and preferences.

## Screenshots


### 1. Home Page

![Home Page](pictures/1.png)

### 2. Business Menu

![Business Menu](pictures/2.png)

### 4. Seller Dashboard

![Seller Dashboard](pictures/4.png)


