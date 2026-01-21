package com.pharmacy.system.model;

import java.sql.Date;

public class Medicine {
    private int medicineId;
    private String name;
    private String batchNumber;
    private String manufacturer;
    private double price;
    private int quantity;
    private Date expiryDate;

    public Medicine() {
    }

    public Medicine(int medicineId, String name, String batchNumber, String manufacturer, double price, int quantity,
            Date expiryDate) {
        this.medicineId = medicineId;
        this.name = name;
        this.batchNumber = batchNumber;
        this.manufacturer = manufacturer;
        this.price = price;
        this.quantity = quantity;
        this.expiryDate = expiryDate;
    }

    public int getMedicineId() {
        return medicineId;
    }

    public void setMedicineId(int medicineId) {
        this.medicineId = medicineId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getBatchNumber() {
        return batchNumber;
    }

    public void setBatchNumber(String batchNumber) {
        this.batchNumber = batchNumber;
    }

    public String getManufacturer() {
        return manufacturer;
    }

    public void setManufacturer(String manufacturer) {
        this.manufacturer = manufacturer;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public Date getExpiryDate() {
        return expiryDate;
    }

    public void setExpiryDate(Date expiryDate) {
        this.expiryDate = expiryDate;
    }

    @Override
    public String toString() {
        return String.format("ID: %d | Name: %s | Batch: %s | Qty: %d | Price: %.2f | Exp: %s",
                medicineId, name, batchNumber, quantity, price, expiryDate);
    }
}
