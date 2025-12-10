package com.cipher.Billing.Software.Service.impl;

import com.cipher.Billing.Software.Constants.PaymentMethod;
import com.cipher.Billing.Software.Entity.OrderEntity;
import com.cipher.Billing.Software.Entity.OrderedProductEntity;
import com.cipher.Billing.Software.Model.PaymentDetails;
import com.cipher.Billing.Software.Model.Request.OrderRequest;
import com.cipher.Billing.Software.Model.Request.OrderedProductRequest;
import com.cipher.Billing.Software.Model.Request.PaymentVerificationRequest;
import com.cipher.Billing.Software.Model.Response.OrderResponse;
import com.cipher.Billing.Software.Model.Response.OrderedProductResponse;
import com.cipher.Billing.Software.Repository.OrderRepository;
import com.cipher.Billing.Software.Service.Interface.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service

public class OrderServiceImpl implements OrderService {

    @Autowired
    private OrderRepository orderRepository;

    private OrderEntity generateOrderEntity(OrderRequest request) {
      return OrderEntity.builder()
              .customerName(request.getCustomerName())
              .customerNumber(request.getCustomerNumber())
              .subTotal(request.getSubTotal())
              .tax(request.getTax())
              .grandTotal(request.getGrandTotal())
              .paymentMethod(PaymentMethod.valueOf(request.getPaymentMethods().toUpperCase()))
              .orderedProducts(request.getOrderedProducts().stream().map((product) -> generateOrderedProductEntity(product)).toList())
              .build();
    }
    private OrderedProductEntity generateOrderedProductEntity(OrderedProductRequest request) {
        return OrderedProductEntity.builder()
                .name(request.getName())
                .productId(request.getProductId())
                .price(request.getPrice())
                .quantity(request.getQuantity())
                .build();

    }
    private OrderResponse generateOrderResponse(OrderEntity order) {
        return OrderResponse.builder()
                .orderId(order.getOrderId())
                .customerName(order.getCustomerName())
                .customerNumber(order.getCustomerNumber())
                .subTotal(order.getSubTotal())
                .tax(order.getTax())
                .grandTotal(order.getGrandTotal())
                .paymentMethod(order.getPaymentMethod())
                .paymentDetails(order.getPaymentDetails())
                .createdAt(order.getCreatedAt())
                .orderedProducts(order.getOrderedProducts().stream().map(product -> generateOrderedProductResponse(product)).toList())
                .build();
    }
    private OrderedProductResponse generateOrderedProductResponse(OrderedProductEntity product) {
        return OrderedProductResponse.builder()
                .name(product.getName())
                .productId(product.getProductId())
                .price(product.getPrice())
                .quantity(product.getQuantity())
                .build();
    }
    @Override
    public List<OrderResponse> latestOrders() {
        return
                orderRepository.getLatestOrders().stream().map(order -> generateOrderResponse(order)).toList();

    }

    @Override
    public OrderResponse addNewOrder(OrderRequest request) {
        OrderEntity newOrder=generateOrderEntity(request);
        PaymentDetails paymentDetails=new PaymentDetails();
        if(newOrder.getPaymentMethod()==PaymentMethod.CASH) {
            paymentDetails.setStatus(PaymentDetails.Payment.COMPLETED);
        } else {
            paymentDetails.setStatus(PaymentDetails.Payment.PENDING);
        }
        newOrder.setPaymentDetails(paymentDetails);
        return generateOrderResponse(orderRepository.save(newOrder));
    }

    @Override
    public void deleteOrder(String orderId) {
        OrderEntity order=orderRepository.getOrderById(orderId).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,"Data not found"));
        orderRepository.deleteById(order.getId());
    }

    @Override
    public OrderResponse verifyOrder(PaymentVerificationRequest request) {
        OrderEntity order=orderRepository.getOrderById(request.getOrderId()).orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,request.toString()));
        PaymentDetails paymentDetails=order.getPaymentDetails();
        paymentDetails.setPaymentOrderId(request.getPaymentOrderId());
        paymentDetails.setPaymentId(request.getPaymentId());
        paymentDetails.setStatus(PaymentDetails.Payment.COMPLETED);
        order.setPaymentDetails(paymentDetails);
        return generateOrderResponse(orderRepository.save(order));
    }

    @Override
    public void deleteAllOrder() {
        orderRepository.deleteAll();
    }

    @Override
    public Long getTodayOrderCount(LocalDateTime start, LocalDateTime end) {
        return orderRepository.getTodayOrderCount(start,end);
    }

    @Override
    public Double getTodaySales(LocalDateTime start, LocalDateTime end) {
        return orderRepository.getTodaySales(start,end);
    }

    @Override
    public List<OrderResponse> getTodayOrders(LocalDateTime start, LocalDateTime end) {
        return orderRepository.getTodayOrders(start,end, PageRequest.of(0,5))
                .stream().map((order) -> generateOrderResponse(order)).toList();
    }
}
