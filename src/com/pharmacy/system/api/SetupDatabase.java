package com.pharmacy.system.api;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.Statement;
import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.List;

public class SetupDatabase {
    private static final String URL = "jdbc:mysql://localhost:3306/?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC";
    private static final String USER = "root";
    private static final String PASSWORD = "root1234";

    public static void main(String[] args) {
        System.out.println("Initializing Database...");

        try (Connection conn = DriverManager.getConnection(URL, USER, PASSWORD);
                Statement stmt = conn.createStatement()) {

            // Read schema.sql
            String content = Files.readString(Paths.get("database/schema.sql"));

            // Split by semicolon (naive implementation, but works for this simple schema)
            String[] commands = content.split(";");

            for (String command : commands) {
                if (command.trim().isEmpty())
                    continue;
                try {
                    stmt.execute(command);
                    System.out.println("Executed: " + command.trim().split("\n")[0] + "...");
                } catch (Exception e) {
                    // Ignore "database exists" or "table exists" errors nicely
                    System.out.println("Note: " + e.getMessage());
                }
            }
            System.out.println("Database initialization complete!");

        } catch (Exception e) {
            e.printStackTrace();
            System.err.println("Failed to initialize database. Ensure MySQL is running on port 3306.");
        }
    }
}
