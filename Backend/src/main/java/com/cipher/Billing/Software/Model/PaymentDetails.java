package com.cipher.Billing.Software.Model;


import jakarta.persistence.Embeddable;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
@Builder
@Embeddable
public class PaymentDetails {
    private String paymentOrderId;
    private String paymentId;
    @Enumerated(EnumType.STRING)
    private Payment status;

    public enum Payment {
        PENDING,COMPLETED,FAILED
    }
}
