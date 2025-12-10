package com.cipher.Billing.Software.Model.Response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.sql.Timestamp;

@Builder
@Data
@AllArgsConstructor
@NoArgsConstructor

public class ProductResponse {

    private String productId;
    private String name;
    private String description;
    private BigDecimal price;
    private Timestamp createdAt;
    private Timestamp updatedAt;
    private String categoryName;
    private String imageUrl;
    private String categoryId;
}
