package com.cipher.Billing.Software.Service.impl;

import com.cipher.Billing.Software.Entity.UserEntity;
import com.cipher.Billing.Software.Model.Request.UserRequest;
import com.cipher.Billing.Software.Model.Response.UserResponse;
import com.cipher.Billing.Software.Repository.UserRepository;
import com.cipher.Billing.Software.Service.Interface.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.UUID;

@Service

public class UserServiceImpl implements UserService {

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    private UserEntity getUserEntity(UserRequest user) {
        return UserEntity.builder()
                .user_id(UUID.randomUUID().toString())
                .name(user.getName())
                .email(user.getEmail())
                .password(passwordEncoder.encode(user.getPassword()))
                .role(user.getRole())
                .build();

    }
    private UserResponse getUserResponse(UserEntity user) {
        return UserResponse.builder()
                .userId(user.getUser_id())
                .name(user.getName())
                .email(user.getEmail())
                .password(user.getPassword())
                .role(user.getRole())
                .createdAt(user.getCreatedAt())
                .updatedAt(user.getUpdatedAt())
                .build();
    }
    @Override
    public List<UserResponse> getUsersData() {
        return userRepo.findAll().stream().map(user -> getUserResponse(user)).toList();
    }

    @Override
    public UserResponse createUser(UserRequest userRequest) {
        return getUserResponse(userRepo.save(getUserEntity(userRequest)));
    }

    @Override
    public UserEntity getUserDataByEmail(String email) {
        UserEntity user=userRepo.getUserByEmail(email).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,"Data not found"));
        return user;
    }

    @Override
    public void deleteUser(String userId) {
        UserEntity user=userRepo.getUserbyUserId(userId).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,"Data not found"));
        userRepo.deleteById(user.getId());
    }
}
