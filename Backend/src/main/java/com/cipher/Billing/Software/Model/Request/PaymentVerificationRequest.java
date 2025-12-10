package com.cipher.Billing.Software.Model.Request;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class PaymentVerificationRequest {

    private String paymentOrderId;
    private String paymentId;
    private String signature;
    private String orderId;

}
