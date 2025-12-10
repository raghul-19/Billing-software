package com.cipher.Billing.Software.Service.Interface;


import com.cipher.Billing.Software.Entity.UserEntity;
import com.cipher.Billing.Software.Model.Request.UserRequest;
import com.cipher.Billing.Software.Model.Response.UserResponse;

import java.util.List;

public interface UserService {

    List<UserResponse> getUsersData();
    UserResponse createUser(UserRequest userRequest);

    UserEntity getUserDataByEmail(String email);

    void deleteUser(String userId);
}
