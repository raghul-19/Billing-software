package com.cipher.Billing.Software.Model.Response;

import jakarta.persistence.Entity;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.sql.Timestamp;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class CategoryResponse {

    private String categoryId;
    private String name;
    private String description;
    private String imgUrl;
    private Timestamp createdAt;
    private Timestamp updatedAt;
    private String bgColor;
    private int items;

}
