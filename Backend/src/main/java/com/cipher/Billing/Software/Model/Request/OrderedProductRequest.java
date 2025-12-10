package com.cipher.Billing.Software.Model.Request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class OrderedProductRequest {

    private String productId;
    private String name;
    private BigDecimal price;
    private int quantity;
}
