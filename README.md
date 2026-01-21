# Pharmacy Management System

A Java Console-based application for managing a pharmacy's inventory, sales, and reporting using MySQL.

## Features
- **Authentication**: Role-based login (Admin/Pharmacist).
- **Inventory Management**: Add, Update, Delete, View medicines.
- **Billing**: Process sales, calculate totals, decrease stock automatically.
- **Reporting**: View low stock and expiring medicines.

## Prerequisites
- Java Development Kit (JDK) 8 or higher.
- MySQL Server.
- MySQL JDBC Driver (`mysql-connector-j-*.jar`).

## Setup Instructions

### 1. Database Setup
1. Open your MySQL Client (Workbench, Command Line, or phpMyAdmin).
2. Run the script located in `database/schema.sql`.
   - This creates `pharmacy_db` and standard tables.
   - It also inserts default users: `admin` (pwd: `admin123`) and `pharma` (pwd: `pharma123`).

### 2. Configure Database Connection
1. Open `src/com/pharmacy/system/util/DBConnection.java`.
2. Update the `USER` and `PASSWORD` constants to match your MySQL credentials.
   ```java
   private static final String USER = "root";
   private static final String PASSWORD = "your_password";
   ```

### 3. Running in Eclipse/IntelliJ
1. **Import Project**: Open the `pharmacy management System` folder as a project.
2. **Add JDBC Library**:
   - Download MySQL Connector/J from [mysql.com](https://dev.mysql.com/downloads/connector/j/) or use Maven.
   - Add the JAR file to your project's Build Path / Libraries.
3. **Run**:
   - Locate `src/com/pharmacy/system/Main.java`.
   - Right-click and select "Run Main.main()".

### 4. Compiling & Running from Command Line
```bash
# Compile all files
javac -d bin -cp "lib/mysql-connector.jar" src/com/pharmacy/system/**/*.java

# Run
java -cp "bin;lib/mysql-connector.jar" com.pharmacy.system.Main
```
*(Note: You need to create a `lib` folder and place the mysql jar there, and a `bin` folder for output for the CLI commands to work exactly as above).*

## Usage
- **Admin**: Login to manage stock and view reports.
- **Pharmacist**: Login to sell medicines to customers.
