package com.pharmacy.system.model;

import java.sql.Timestamp;

public class Sale {
    private int saleId;
    private int customerId;
    private Timestamp saleDate;
    private double totalAmount;

    public Sale() {
    }

    public Sale(int saleId, int customerId, Timestamp saleDate, double totalAmount) {
        this.saleId = saleId;
        this.customerId = customerId;
        this.saleDate = saleDate;
        this.totalAmount = totalAmount;
    }

    public int getSaleId() {
        return saleId;
    }

    public void setSaleId(int saleId) {
        this.saleId = saleId;
    }

    public int getCustomerId() {
        return customerId;
    }

    public void setCustomerId(int customerId) {
        this.customerId = customerId;
    }

    public Timestamp getSaleDate() {
        return saleDate;
    }

    public void setSaleDate(Timestamp saleDate) {
        this.saleDate = saleDate;
    }

    public double getTotalAmount() {
        return totalAmount;
    }

    public void setTotalAmount(double totalAmount) {
        this.totalAmount = totalAmount;
    }
}
