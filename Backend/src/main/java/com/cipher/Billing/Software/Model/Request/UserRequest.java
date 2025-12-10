package com.cipher.Billing.Software.Model.Request;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.validator.constraints.Length;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder

public class UserRequest {

    @JsonProperty("name")
    @NotBlank(message = "Username is required")
    private String name;

    @JsonProperty("email")
    @Email
    private String email;

    @JsonProperty("password")
    @Length(min=6,max=20)
    private String password;

    @JsonProperty("role")
    @NotBlank(message = "Role is required")
    private String role;
}
