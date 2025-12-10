package com.cipher.Billing.Software.Entity;

import jakarta.persistence.*;
import jdk.jfr.Timespan;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.OnDelete;
import org.hibernate.annotations.OnDeleteAction;

import java.math.BigDecimal;
import java.sql.Timestamp;

@Entity
@Table(name = "product_data")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder

public class ProductEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @Column(name="product_id")
    private String productId;

    @Column(name="product_name")
    private String name;

    @Column(name="product_description")
    private String description;

    @Column(name="product_price")
    private BigDecimal price;

    @CreationTimestamp
    @Column(name="created_at",updatable = false)
    private Timestamp createdAt;

    @Column(name="updated_at")
    private Timestamp updatedAt;

    @Column(name="image_url")
    private String imageUrl;



    @ManyToOne
    @JoinColumn(name="category_id",nullable = false)
    @OnDelete(action= OnDeleteAction.RESTRICT)
    private CategoryEntity category;
}
