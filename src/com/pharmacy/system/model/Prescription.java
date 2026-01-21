package com.pharmacy.system.model;

import java.sql.Date;

public class Prescription {
    private int prescriptionId;
    private int customerId;
    private String doctorName;
    private Date prescriptionDate;
    private String details;

    public Prescription() {
    }

    public Prescription(int prescriptionId, int customerId, String doctorName, Date prescriptionDate, String details) {
        this.prescriptionId = prescriptionId;
        this.customerId = customerId;
        this.doctorName = doctorName;
        this.prescriptionDate = prescriptionDate;
        this.details = details;
    }

    public int getPrescriptionId() {
        return prescriptionId;
    }

    public void setPrescriptionId(int prescriptionId) {
        this.prescriptionId = prescriptionId;
    }

    public int getCustomerId() {
        return customerId;
    }

    public void setCustomerId(int customerId) {
        this.customerId = customerId;
    }

    public String getDoctorName() {
        return doctorName;
    }

    public void setDoctorName(String doctorName) {
        this.doctorName = doctorName;
    }

    public Date getPrescriptionDate() {
        return prescriptionDate;
    }

    public void setPrescriptionDate(Date prescriptionDate) {
        this.prescriptionDate = prescriptionDate;
    }

    public String getDetails() {
        return details;
    }

    public void setDetails(String details) {
        this.details = details;
    }
}
