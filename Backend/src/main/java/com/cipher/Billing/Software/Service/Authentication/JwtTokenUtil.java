package com.cipher.Billing.Software.Service.Authentication;

import com.cipher.Billing.Software.Entity.UserEntity;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.stereotype.Service;

import java.security.Key;
import java.util.Base64;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@Service

public class JwtTokenUtil {

    private final String secretKey="aTxgY3MkWc1K4BXY5+OZqFf6MxQj1bUVk1n5HOdcQkE=";

    public String generateJwtToken(UserEntity user) {
        Map<String,Object>claims=new HashMap<>();
        claims.put("name",user.getName());
        claims.put("role",user.getRole());
        return createNewJwtToken(user.getEmail(),claims);
    }
    private Key generateSecretKey() {
        byte[] keyBytes=Decoders.BASE64.decode(secretKey);
        return Keys.hmacShaKeyFor(keyBytes);
    }
    private String createNewJwtToken(String subject,Map<String,Object>claims) {
        return Jwts.builder()
                .setClaims(claims)
                .setSubject(subject)
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis()+1000*60*60*10))
                .signWith(generateSecretKey())
                .compact();
    }
    public Claims extractAllTheClaims(String token) {
        return Jwts.parser()
                .setSigningKey(generateSecretKey())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    public boolean isTokenExpired(String token) {
        Date expiryDate=extractAllTheClaims(token).getExpiration();
        return expiryDate.before(new Date());
    }


    private boolean isValidToken(String token, String subject) {
        return extractAllTheClaims(token).getSubject().equals(subject);
    }

    public boolean validateJwtToken(String token, String subject) {
        try {
            return (!isTokenExpired(token)) && (isValidToken(token,subject));
        } catch(Exception e) {
            return false;
        }

    }
    public String extractUserEmailFromToken(String token) {
        return extractAllTheClaims(token).getSubject();
    }
}