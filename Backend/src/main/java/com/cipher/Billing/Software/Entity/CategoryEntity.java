package com.cipher.Billing.Software.Entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CurrentTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.sql.Timestamp;

@Entity
@Table(name="product_category")
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class CategoryEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name="id")
    private int id;

    @Column(unique = true,name="category_id")
    private String category_id;

    @Column(name="category_name",unique = true)
    private String name;

    @Column(name="category_description")
    private String description;

    @Column(name="bg-color")
    private String bgColor;

    @Column(name="img_url")
    private String imgUrl;

    @Builder.Default
    private int items=0;

    @CurrentTimestamp
    @Column(name="category_createdAt",updatable = false)
    private Timestamp createAt;

    @UpdateTimestamp
    @Column(name="category_updatedAt")
    private Timestamp updatedAt;
}
