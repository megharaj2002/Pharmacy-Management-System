package com.pharmacy.system.dao;

import com.pharmacy.system.model.Sale;
import com.pharmacy.system.model.SaleItem;
import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class SaleDAO {

    public void processSale(Sale sale, List<SaleItem> items) throws SQLException {
        Connection conn = null;
        PreparedStatement saleStmt = null;
        PreparedStatement itemStmt = null;
        PreparedStatement updateStockStmt = null;

        String insertSaleSql = "INSERT INTO sales (customer_id, total_amount, sale_date) VALUES (?, ?, NOW())";
        String insertItemSql = "INSERT INTO sale_items (sale_id, medicine_id, quantity, price_per_unit, total_price) VALUES (?, ?, ?, ?, ?)";
        String updateStockSql = "UPDATE medicines SET quantity = quantity - ? WHERE medicine_id = ?";

        try {
            conn = DatabaseConnection.getConnection();
            conn.setAutoCommit(false); // Start Transaction

            // 1. Insert Sale Record
            saleStmt = conn.prepareStatement(insertSaleSql, Statement.RETURN_GENERATED_KEYS);
            if (sale.getCustomerId() > 0) {
                saleStmt.setInt(1, sale.getCustomerId());
            } else {
                saleStmt.setNull(1, Types.INTEGER);
            }
            saleStmt.setDouble(2, sale.getTotalAmount());
            saleStmt.executeUpdate();

            int saleId = 0;
            try (ResultSet generatedKeys = saleStmt.getGeneratedKeys()) {
                if (generatedKeys.next()) {
                    saleId = generatedKeys.getInt(1);
                    sale.setSaleId(saleId);
                }
            }

            // 2. Insert Sale Items and Update Stock
            itemStmt = conn.prepareStatement(insertItemSql);
            updateStockStmt = conn.prepareStatement(updateStockSql);

            for (SaleItem item : items) {
                // Add Item
                itemStmt.setInt(1, saleId);
                itemStmt.setInt(2, item.getMedicineId());
                itemStmt.setInt(3, item.getQuantity());
                itemStmt.setDouble(4, item.getPricePerUnit());
                itemStmt.setDouble(5, item.getTotalPrice());
                itemStmt.addBatch();

                // Update Stock
                updateStockStmt.setInt(1, item.getQuantity());
                updateStockStmt.setInt(2, item.getMedicineId());
                updateStockStmt.addBatch();
            }

            itemStmt.executeBatch();
            updateStockStmt.executeBatch();

            conn.commit(); // Commit Transaction

        } catch (SQLException e) {
            if (conn != null) {
                try {
                    conn.rollback();
                } catch (SQLException ex) {
                    ex.printStackTrace();
                }
            }
            e.printStackTrace();
            throw e; // Re-throw to notify caller
        } finally {
            if (saleStmt != null)
                saleStmt.close();
            if (itemStmt != null)
                itemStmt.close();
            if (updateStockStmt != null)
                updateStockStmt.close();
            if (conn != null) {
                conn.setAutoCommit(true);
                conn.close();
            }
        }
    }

    public List<Sale> getAllSales() {
        List<Sale> sales = new ArrayList<>();
        String sql = "SELECT * FROM sales ORDER BY sale_date DESC";

        try (Connection conn = DatabaseConnection.getConnection();
                Statement stmt = conn.createStatement();
                ResultSet rs = stmt.executeQuery(sql)) {

            while (rs.next()) {
                Sale s = new Sale();
                s.setSaleId(rs.getInt("sale_id"));
                s.setCustomerId(rs.getInt("customer_id"));
                s.setTotalAmount(rs.getDouble("total_amount"));
                s.setSaleDate(rs.getTimestamp("sale_date"));
                sales.add(s);
            }
        } catch (SQLException e) {
            e.printStackTrace();
        }
        return sales;
    }
}
