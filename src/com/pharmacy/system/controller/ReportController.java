package com.pharmacy.system.controller;

import com.pharmacy.system.dao.ReportDAO;
import com.pharmacy.system.model.Medicine;
import com.pharmacy.system.view.ConsoleMenu;
import java.sql.Date;
import java.util.List;

public class ReportController {
    private ReportDAO reportDAO;
    private ConsoleMenu menu;

    public ReportController(ConsoleMenu menu) {
        this.reportDAO = new ReportDAO();
        this.menu = menu;
    }

    public void showReports() {
        while (true) {
            menu.showMessage("\n=== REPORTS ===");
            menu.showMessage("1. Low Stock Report");
            menu.showMessage("2. Expiry Report");
            menu.showMessage("3. Back");

            int choice = menu.readInt("Choice");
            try {
                if (choice == 1) {
                    int limit = menu.readInt("Enter quantity threshold");
                    List<Medicine> meds = reportDAO.getLowStockMedicines(limit);
                    printList(meds);
                } else if (choice == 2) {
                    Date date = menu.readDate("Enter cut-off date");
                    List<Medicine> meds = reportDAO.getExpiringMedicines(date);
                    printList(meds);
                } else {
                    return;
                }
            } catch (Exception e) {
                menu.showError("Error generating report: " + e.getMessage());
            }
        }
    }

    private void printList(List<Medicine> meds) {
        if (meds.isEmpty()) {
            menu.showMessage("No records found.");
        } else {
            for (Medicine m : meds)
                System.out.println(m);
        }
    }
}
