package com.pharmacy.system.view;

import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.sql.Date;

public class ConsoleMenu {
    private BufferedReader reader;

    public ConsoleMenu() {
        reader = new BufferedReader(new InputStreamReader(System.in));
    }

    public void showMessage(String message) {
        System.out.println(message);
    }

    public void showError(String error) {
        System.err.println("ERROR: " + error);
    }

    public String readString(String prompt) {
        System.out.print(prompt + ": ");
        try {
            return reader.readLine();
        } catch (IOException e) {
            return "";
        }
    }

    public int readInt(String prompt) {
        while (true) {
            try {
                String input = readString(prompt);
                return Integer.parseInt(input);
            } catch (NumberFormatException e) {
                showError("Invalid input. Please enter a number.");
            }
        }
    }

    public double readDouble(String prompt) {
        while (true) {
            try {
                String input = readString(prompt);
                return Double.parseDouble(input);
            } catch (NumberFormatException e) {
                showError("Invalid input. Please enter a valid amount.");
            }
        }
    }

    public Date readDate(String prompt) {
        SimpleDateFormat sdf = new SimpleDateFormat("yyyy-MM-dd");
        while (true) {
            try {
                String input = readString(prompt + " (yyyy-MM-dd)");
                java.util.Date parsed = sdf.parse(input);
                return new Date(parsed.getTime());
            } catch (ParseException e) {
                showError("Invalid date format. Use yyyy-MM-dd.");
            }
        }
    }
}
