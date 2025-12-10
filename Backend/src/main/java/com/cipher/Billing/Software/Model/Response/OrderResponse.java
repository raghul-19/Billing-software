package com.cipher.Billing.Software.Model.Response;

import com.cipher.Billing.Software.Constants.PaymentMethod;
import com.cipher.Billing.Software.Model.PaymentDetails;
import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Builder
@AllArgsConstructor
@NoArgsConstructor
@Data

public class OrderResponse {

    private String orderId;
    private String customerName;
    private String customerNumber;
    private List<OrderedProductResponse> orderedProducts;
    private PaymentMethod paymentMethod;
    private BigDecimal subTotal;
    private BigDecimal tax;
    private BigDecimal grandTotal;
    private PaymentDetails paymentDetails;
    @JsonFormat(pattern = "MMM dd, yyyy, hh:mm a")
    private LocalDateTime createdAt;
}
