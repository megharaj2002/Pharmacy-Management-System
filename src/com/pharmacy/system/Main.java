package com.pharmacy.system;

import com.pharmacy.system.controller.*;
import com.pharmacy.system.model.User;
import com.pharmacy.system.view.ConsoleMenu;

public class Main {
    private ConsoleMenu menu;
    private AuthController authController;
    private InventoryController inventoryController;
    private SalesController salesController;
    private ReportController reportController;

    private User currentUser;

    public Main() {
        menu = new ConsoleMenu();
        authController = new AuthController(menu);
        inventoryController = new InventoryController(menu);
        salesController = new SalesController(menu);
        reportController = new ReportController(menu);
    }

    public void start() {
        while (true) {
            if (currentUser == null) {
                currentUser = authController.login();
                if (currentUser == null) {
                    String retry = menu.readString("Retry? (y/n)");
                    if (!retry.equalsIgnoreCase("y")) {
                        menu.showMessage("Goodbye!");
                        break;
                    }
                }
            } else {
                showRoleMenu();
            }
        }
    }

    private void showRoleMenu() {
        menu.showMessage("\n=== DASHBOARD: " + currentUser.getRole() + " ===");
        if ("ADMIN".equalsIgnoreCase(currentUser.getRole())) {
            showAdminMenu();
        } else {
            showPharmacistMenu();
        }
    }

    private void showAdminMenu() {
        menu.showMessage("1. Inventory Management");
        menu.showMessage("2. Reports");
        menu.showMessage("3. Logout");

        int choice = menu.readInt("Enter Choice");
        switch (choice) {
            case 1:
                inventoryController.showMenu();
                break;
            case 2:
                reportController.showReports();
                break;
            case 3:
                logout();
                break;
            default:
                menu.showError("Invalid Choice");
        }
    }

    private void showPharmacistMenu() {
        menu.showMessage("1. Process Sale (Billing)");
        menu.showMessage("2. Search Medicine"); // Reusing inventory view for searching
        menu.showMessage("3. Logout");

        int choice = menu.readInt("Enter Choice");
        switch (choice) {
            case 1:
                salesController.processSale();
                break;
            case 2:
                inventoryController.showMenu();
                break; // Pharmacists can also view/manage if needed, or restricting just to view?
                       // For simplicity, reusing full menu but maybe I should restrict permissions.
                       // Let's assume pharmacists can also update stock for now or just view.
            case 3:
                logout();
                break;
            default:
                menu.showError("Invalid Choice");
        }
    }

    private void logout() {
        currentUser = null;
        menu.showMessage("Logged out.");
    }

    public static void main(String[] args) {
        new Main().start();
    }
}
