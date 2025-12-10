package com.cipher.Billing.Software.Model.Response;


import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.Date;

@Builder
@AllArgsConstructor
@NoArgsConstructor
@Data

public class PaymentResponse  {

    private String razorOrderId;
    private String entity;
    private int amount;
    private String currency;
    private Date createdAt;
    private String receipt;
}
