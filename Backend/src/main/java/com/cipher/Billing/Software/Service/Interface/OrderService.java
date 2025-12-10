package com.cipher.Billing.Software.Service.Interface;

import com.cipher.Billing.Software.Model.Request.OrderRequest;
import com.cipher.Billing.Software.Model.Request.PaymentVerificationRequest;
import com.cipher.Billing.Software.Model.Response.OrderResponse;

import java.time.LocalDateTime;
import java.util.List;

public interface OrderService {

    List<OrderResponse> latestOrders();
    OrderResponse addNewOrder(OrderRequest request);
    void deleteOrder(String orderId);
    OrderResponse verifyOrder(PaymentVerificationRequest request);
    void deleteAllOrder();
    Long getTodayOrderCount(LocalDateTime start,LocalDateTime end);
    Double getTodaySales(LocalDateTime start,LocalDateTime end);
    List<OrderResponse> getTodayOrders(LocalDateTime start,LocalDateTime end);
}
