package com.pharmacy.system.dao;

import com.pharmacy.system.model.Medicine;
import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class MedicineDAO {

    public List<Medicine> getAllMedicines() {
        List<Medicine> medicines = new ArrayList<>();
        String sql = "SELECT * FROM medicines";

        try (Connection conn = DatabaseConnection.getConnection();
                Statement stmt = conn.createStatement();
                ResultSet rs = stmt.executeQuery(sql)) {

            while (rs.next()) {
                Medicine m = new Medicine();
                m.setMedicineId(rs.getInt("medicine_id"));
                m.setName(rs.getString("name"));
                m.setBatchNumber(rs.getString("batch_number"));
                m.setManufacturer(rs.getString("manufacturer"));
                m.setPrice(rs.getDouble("price"));
                m.setQuantity(rs.getInt("quantity"));
                m.setExpiryDate(rs.getDate("expiry_date"));
                medicines.add(m);
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return medicines;
    }

    public void addMedicine(Medicine m) {
        String sql = "INSERT INTO medicines (name, batch_number, manufacturer, price, quantity, expiry_date) VALUES (?, ?, ?, ?, ?, ?)";

        try (Connection conn = DatabaseConnection.getConnection();
                PreparedStatement pstmt = conn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS)) {

            pstmt.setString(1, m.getName());
            pstmt.setString(2, m.getBatchNumber());
            pstmt.setString(3, m.getManufacturer());
            pstmt.setDouble(4, m.getPrice());
            pstmt.setInt(5, m.getQuantity());
            pstmt.setDate(6, m.getExpiryDate());

            pstmt.executeUpdate();

            // Retrieve generated ID
            try (ResultSet generatedKeys = pstmt.getGeneratedKeys()) {
                if (generatedKeys.next()) {
                    m.setMedicineId(generatedKeys.getInt(1));
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    public void updateMedicine(Medicine m) {
        String sql = "UPDATE medicines SET name=?, batch_number=?, manufacturer=?, price=?, quantity=?, expiry_date=? WHERE medicine_id=?";

        try (Connection conn = DatabaseConnection.getConnection();
                PreparedStatement pstmt = conn.prepareStatement(sql)) {

            pstmt.setString(1, m.getName());
            pstmt.setString(2, m.getBatchNumber());
            pstmt.setString(3, m.getManufacturer());
            pstmt.setDouble(4, m.getPrice());
            pstmt.setInt(5, m.getQuantity());
            pstmt.setDate(6, m.getExpiryDate());
            pstmt.setInt(7, m.getMedicineId());

            pstmt.executeUpdate();
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    public void deleteMedicine(int id) {
        String sql = "DELETE FROM medicines WHERE medicine_id=?";

        try (Connection conn = DatabaseConnection.getConnection();
                PreparedStatement pstmt = conn.prepareStatement(sql)) {

            pstmt.setInt(1, id);
            pstmt.executeUpdate();
        } catch (SQLException e) {
            e.printStackTrace();
        }
    }

    // Helper method to get a single medicine by ID (useful for Sales)
    public Medicine getMedicineById(int id) {
        String sql = "SELECT * FROM medicines WHERE medicine_id=?";
        try (Connection conn = DatabaseConnection.getConnection();
                PreparedStatement pstmt = conn.prepareStatement(sql)) {

            pstmt.setInt(1, id);
            try (ResultSet rs = pstmt.executeQuery()) {
                if (rs.next()) {
                    Medicine m = new Medicine();
                    m.setMedicineId(rs.getInt("medicine_id"));
                    m.setName(rs.getString("name"));
                    m.setBatchNumber(rs.getString("batch_number"));
                    m.setManufacturer(rs.getString("manufacturer"));
                    m.setPrice(rs.getDouble("price"));
                    m.setQuantity(rs.getInt("quantity"));
                    m.setExpiryDate(rs.getDate("expiry_date"));
                    return m;
                }
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return null;
    }
}
