package com.cipher.Billing.Software.Entity;


import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Entity
@Table(name="ordered_product")
@Builder
@AllArgsConstructor
@NoArgsConstructor
@Data

public class OrderedProductEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String productId;
    private String name;
    private BigDecimal price;
    private int quantity;

}
