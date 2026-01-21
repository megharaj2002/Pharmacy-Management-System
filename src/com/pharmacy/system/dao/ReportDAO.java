package com.pharmacy.system.dao;

import com.pharmacy.system.model.Medicine;
import com.pharmacy.system.util.DBConnection;
import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class ReportDAO {

    public List<Medicine> getLowStockMedicines(int threshold) throws SQLException, ClassNotFoundException {
        List<Medicine> medicines = new ArrayList<>();
        String query = "SELECT * FROM medicines WHERE quantity <= ?";
        try (Connection conn = DBConnection.getConnection();
                PreparedStatement pstmt = conn.prepareStatement(query)) {

            pstmt.setInt(1, threshold);
            try (ResultSet rs = pstmt.executeQuery()) {
                while (rs.next()) {
                    medicines.add(new Medicine(
                            rs.getInt("medicine_id"),
                            rs.getString("name"),
                            rs.getString("batch_number"),
                            rs.getString("manufacturer"),
                            rs.getDouble("price"),
                            rs.getInt("quantity"),
                            rs.getDate("expiry_date")));
                }
            }
        }
        return medicines;
    }

    public List<Medicine> getExpiringMedicines(Date thresholdDate) throws SQLException, ClassNotFoundException {
        List<Medicine> medicines = new ArrayList<>();
        String query = "SELECT * FROM medicines WHERE expiry_date <= ?";
        try (Connection conn = DBConnection.getConnection();
                PreparedStatement pstmt = conn.prepareStatement(query)) {

            pstmt.setDate(1, thresholdDate);
            try (ResultSet rs = pstmt.executeQuery()) {
                while (rs.next()) {
                    medicines.add(new Medicine(
                            rs.getInt("medicine_id"),
                            rs.getString("name"),
                            rs.getString("batch_number"),
                            rs.getString("manufacturer"),
                            rs.getDouble("price"),
                            rs.getInt("quantity"),
                            rs.getDate("expiry_date")));
                }
            }
        }
        return medicines;
    }
}
