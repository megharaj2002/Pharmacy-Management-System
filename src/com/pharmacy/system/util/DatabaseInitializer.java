package com.pharmacy.system.util;

import java.io.BufferedReader;
import java.io.FileReader;
import java.io.File;
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.Statement;

public class DatabaseInitializer {
    private static final String URL_NO_DB = "jdbc:mysql://localhost:3306/";
    private static final String DB_NAME = "pharmacy_db";
    private static final String USER = "root";
    private static final String PASSWORD = "root1234"; // Matches your setup

    public static void main(String[] args) {
        try {
            System.out.println("Connecting to MySQL...");
            // 1. Connect without DB to create it
            try (Connection conn = DriverManager.getConnection(URL_NO_DB, USER, PASSWORD);
                    Statement stmt = conn.createStatement()) {

                System.out.println("Creating database '" + DB_NAME + "' if it doesn't exist...");
                stmt.executeUpdate("CREATE DATABASE IF NOT EXISTS " + DB_NAME);
            }

            // 2. Connect to the new DB and run schema
            String urlWithDB = URL_NO_DB + DB_NAME;
            try (Connection conn = DriverManager.getConnection(urlWithDB, USER, PASSWORD);
                    Statement stmt = conn.createStatement()) {

                System.out.println("Executing schema.sql...");
                File schemaFile = new File("database/schema.sql");
                if (!schemaFile.exists()) {
                    System.err.println("Error: database/schema.sql not found!");
                    return;
                }

                // Read script
                StringBuilder script = new StringBuilder();
                try (BufferedReader reader = new BufferedReader(new FileReader(schemaFile))) {
                    String line;
                    while ((line = reader.readLine()) != null) {
                        script.append(line).append("\n");
                    }
                }

                // Split by semi-colon to run queries individually
                // Note: simple splitter, might break on complex stored procs but fine for this
                // schema
                String[] queries = script.toString().split(";");
                for (String query : queries) {
                    if (query.trim().isEmpty())
                        continue;
                    try {
                        stmt.execute(query);
                    } catch (Exception e) {
                        System.err.println("Warning running query: " + e.getMessage());
                    }
                }
                System.out.println("Database initialized successfully!");
            }

        } catch (Exception e) {
            e.printStackTrace();
            System.err.println("Initialization failed. Check your password and MySQL server.");
        }
    }
}
