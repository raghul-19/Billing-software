package com.cipher.Billing.Software.Controller;


import com.cipher.Billing.Software.Entity.UserEntity;
import com.cipher.Billing.Software.Model.Request.AuthRequest;
import com.cipher.Billing.Software.Model.Request.UserPassword;
import com.cipher.Billing.Software.Model.Response.AuthResponse;
import com.cipher.Billing.Software.Service.Authentication.JwtTokenUtil;
import com.cipher.Billing.Software.Service.Interface.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private UserService userService;

    @Autowired
    private JwtTokenUtil jwtToken;

    @Autowired
    private BCryptPasswordEncoder encoder;

    @GetMapping("/encode")
    public String encodePassword(@Valid @RequestBody UserPassword user) {
        return encoder.encode(user.password);
    }
    @PostMapping("/login")
    public AuthResponse authenticateUser(@Valid @RequestBody AuthRequest authRequest) throws Exception {
        authenticateUser(authRequest.getEmail(),authRequest.getPassword());
        UserEntity user=userService.getUserDataByEmail(authRequest.getEmail());
        String token=jwtToken.generateJwtToken(user);
        return AuthResponse.builder()
                .email(authRequest.getEmail())
                .token(token)
                .role(user.getRole())
                .build();
    }
    @PutMapping("/validateAuthToken")
    public ResponseEntity<String> validateAuthToken(@RequestParam("token") String token) {
        boolean tokenExpiry=jwtToken.isTokenExpired(token);
        if(tokenExpiry) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid or expired token");
        }
        return ResponseEntity.ok("Valid token");
    }

    private void authenticateUser(String email,String password) throws Exception {
        try {
            authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(email,password));
        } catch(DisabledException e) {
            throw new Exception("User disabled");
        } catch(BadCredentialsException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Incorrect username or password");
        }
    }
}
