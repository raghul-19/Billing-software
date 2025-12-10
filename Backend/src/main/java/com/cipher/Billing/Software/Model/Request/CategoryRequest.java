package com.cipher.Billing.Software.Model.Request;


import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class CategoryRequest {

    @JsonProperty("name")
    @NotBlank(message="Name is required")
    private String name;

    @JsonProperty("description")
    @NotBlank(message="Description is required")
    private String description;

    @JsonProperty("bgColor")
    @NotBlank(message = "Color is required")
    private String color;
}
