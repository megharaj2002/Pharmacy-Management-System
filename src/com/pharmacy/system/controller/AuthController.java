package com.pharmacy.system.controller;

import com.pharmacy.system.dao.UserDAO;
import com.pharmacy.system.model.User;
import com.pharmacy.system.view.ConsoleMenu;
import java.sql.SQLException;

public class AuthController {
    private UserDAO userDAO;
    private ConsoleMenu menu;

    public AuthController(ConsoleMenu menu) {
        this.userDAO = new UserDAO();
        this.menu = menu;
    }

    public User login() {
        menu.showMessage("=== LOGIN ===");
        String username = menu.readString("Username");
        String password = menu.readString("Password");

        try {
            User user = userDAO.login(username, password);
            if (user != null) {
                menu.showMessage("Login Successful! Welcome, " + user.getFullName());
                return user;
            } else {
                menu.showError("Invalid username or password.");
            }
        } catch (ClassNotFoundException | SQLException e) {
            menu.showError("Database error: " + e.getMessage());
        }
        return null;
    }
}
