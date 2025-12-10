package com.cipher.Billing.Software.Controller;

import com.cipher.Billing.Software.Entity.OrderEntity;
import com.cipher.Billing.Software.Model.Request.OrderRequest;
import com.cipher.Billing.Software.Model.Response.OrderResponse;
import com.cipher.Billing.Software.Service.Interface.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/orders")
public class OrderController {
    @Autowired
    private OrderService orderService;

    @PostMapping
    public OrderResponse addNewOrder(@RequestBody OrderRequest request) {
        return orderService.addNewOrder(request);
    }

    @DeleteMapping("/{orderId}")
    public void deleteTheOrder(@PathVariable String orderId) {
        orderService.deleteOrder(orderId);
    }

    @GetMapping("/latest")
    public List<OrderResponse> getLatestOrders() {
        return orderService.latestOrders();
    }

    @DeleteMapping("/deleteAll")
    public void deleteAll() {
        orderService.deleteAllOrder();
    }
}
