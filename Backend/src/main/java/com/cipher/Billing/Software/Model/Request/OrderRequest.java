package com.cipher.Billing.Software.Model.Request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class OrderRequest {

    private String customerName;
    private String customerNumber;
    private List<OrderedProductRequest> orderedProducts;
    private String paymentMethods;
    private BigDecimal subTotal;
    private BigDecimal tax;
    private BigDecimal grandTotal;
}
