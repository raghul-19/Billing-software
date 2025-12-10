package com.cipher.Billing.Software.Controller;

import com.cipher.Billing.Software.Model.Request.UserRequest;
import com.cipher.Billing.Software.Model.Response.UserResponse;
import com.cipher.Billing.Software.Service.Interface.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin")

public class UserController {

    @Autowired
    UserService userService;

    @GetMapping("/users")
    public List<UserResponse> getUsers() {
        return userService.getUsersData();
    }

    @PostMapping("/register")
    public UserResponse addNewUser(@Valid @RequestBody UserRequest user) {
        return userService.createUser(user);
    }

    @DeleteMapping("/users/{id}")
    public void deleteUser(@PathVariable("id") String id) {
        userService.deleteUser(id);
    }

}
