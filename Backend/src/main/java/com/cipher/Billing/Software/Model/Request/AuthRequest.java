package com.cipher.Billing.Software.Model.Request;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.Email;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.validator.constraints.Length;

@Data
@AllArgsConstructor
@NoArgsConstructor

public class AuthRequest {
    @JsonProperty("email")
    @Email
    private String email;

    @JsonProperty("password")
    @Length(min=6,max=20)
    private String password;
}
