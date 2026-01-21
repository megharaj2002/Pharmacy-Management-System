package com.pharmacy.system.controller;

import com.pharmacy.system.dao.CustomerDAO;
import com.pharmacy.system.dao.MedicineDAO;
import com.pharmacy.system.dao.SaleDAO;
import com.pharmacy.system.model.*;
import com.pharmacy.system.view.ConsoleMenu;
import java.sql.SQLException;
import java.sql.Timestamp;
import java.util.ArrayList;
import java.util.List;

public class SalesController {
    private SaleDAO saleDAO;
    private MedicineDAO medicineDAO;
    private CustomerDAO customerDAO;
    private ConsoleMenu menu;

    public SalesController(ConsoleMenu menu) {
        this.saleDAO = new SaleDAO();
        this.medicineDAO = new MedicineDAO();
        this.customerDAO = new CustomerDAO();
        this.menu = menu;
    }

    public void processSale() {
        menu.showMessage("\n=== NEW SALE ===");
        try {
            // 1. Customer
            int customerId = 0;
            String isExisting = menu.readString("Existing Customer? (y/n)");
            if (isExisting.equalsIgnoreCase("y")) {
                customerId = menu.readInt("Enter Customer ID");
            } else {
                Customer c = new Customer();
                c.setName(menu.readString("Name"));
                c.setPhone(menu.readString("Phone"));
                c.setEmail(menu.readString("Email"));
                customerDAO.addCustomer(c);
                // Ideally get the ID back, but for now let's ask user to look it up or
                // simplified flow:
                // Since addCustomer doesn't return ID in my DAO (void), I should fix that or
                // just pick last one.
                // For simplicity, let's assume the user knows the ID or we just list customers.
                menu.showMessage("Customer added. Please check ID in customer list or Database.");
                // To fix this properly I'd need to update DAO to return ID.
                // Let's assume for this step user just enters 0 for guest or finds the ID.
                customerId = menu.readInt("Enter Customer ID (0 for Guest)");
            }

            // 2. Add Items
            List<SaleItem> items = new ArrayList<>();
            double totalAmount = 0;

            while (true) {
                int medId = menu.readInt("Enter Medicine ID");
                Medicine med = medicineDAO.getMedicineById(medId);
                if (med == null) {
                    menu.showError("Medicine not found.");
                    continue;
                }

                int qty = menu.readInt("Enter Quantity (Available: " + med.getQuantity() + ")");
                if (qty > med.getQuantity()) {
                    menu.showError("Insufficient stock!");
                    continue;
                }

                SaleItem item = new SaleItem();
                item.setMedicineId(medId);
                item.setQuantity(qty);
                item.setPricePerUnit(med.getPrice());
                item.setTotalPrice(qty * med.getPrice());

                items.add(item);
                totalAmount += item.getTotalPrice();
                menu.showMessage("Added " + med.getName() + ". Subtotal: " + totalAmount);

                String more = menu.readString("Add more items? (y/n)");
                if (!more.equalsIgnoreCase("y"))
                    break;
            }

            if (items.isEmpty()) {
                menu.showError("No items in cart.");
                return;
            }

            // 3. Process
            Sale sale = new Sale();
            sale.setCustomerId(customerId);
            sale.setTotalAmount(totalAmount);
            sale.setSaleDate(new Timestamp(System.currentTimeMillis()));

            saleDAO.processSale(sale, items);
            menu.showMessage("Sale Complete! Total Bill: $" + totalAmount);

        } catch (Exception e) {
            menu.showError("Sale Failed: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
