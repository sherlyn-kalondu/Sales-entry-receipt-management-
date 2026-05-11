# Setup Instructions

## 1. Backend setup

1. Install Python 3.12+ and MySQL Server.
2. Create a virtual environment inside `backend`.
3. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

4. Copy `.env.example` to `.env` and update database credentials.
   If you keep the project-level `.env` file, Django will read it automatically.
5. Create the MySQL database:

   ```sql
   CREATE DATABASE erp_sales CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```

   If your MySQL `root` user has a password, set that exact password in `.env` as `DB_PASSWORD`.
   If you prefer a dedicated local user, create one and grant it access:

   ```sql
   CREATE USER 'erp_user'@'localhost' IDENTIFIED BY 'strong_password_here';
   GRANT ALL PRIVILEGES ON erp_sales.* TO 'erp_user'@'localhost';
   FLUSH PRIVILEGES;
   ```

   Then update `.env`:

   ```env
   DB_USER=erp_user
   DB_PASSWORD=strong_password_here
   ```

6. Run migrations:

   ```bash
   python manage.py makemigrations
   python manage.py migrate
   ```

7. Create a login user for the new auth pages:

   ```bash
   python manage.py createsuperuser
   ```

8. Create the application roles:

   ```bash
   python manage.py setup_roles
   ```

   Available roles:
   - `cashier`
   - `accountant`
   - `administrator`

9. Seed demo products and customers so the search pages show useful results:

   ```bash
   python manage.py seed_demo_data
   ```

10. Start the API:

   ```bash
   python manage.py runserver
   ```

## 2. Frontend setup

1. Install Node.js 20+.
2. Inside `frontend`, install dependencies:

   ```bash
   npm install
   ```

3. Create `.env` from `.env.example` or set `VITE_API_BASE_URL`.
4. Start the frontend:

   ```bash
   npm run dev
   ```

5. Open `http://localhost:5173` and sign in with the Django user you created.
6. Use the administrator or superuser account to create other users and assign roles from the `Users` page.

## 3. Suggested next implementation steps

1. Add JWT authentication with role-based permissions.
2. Add stock reservation and inventory movement records.
3. Add printable PDF receipt rendering.
4. Add unit and integration tests for checkout validation.
