package com.cipher.Billing.Software.Model.Request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class PaymentRequest {

    private Double amount;
    private String currency;
}
