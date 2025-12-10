package com.cipher.Billing.Software.Controller;

import com.cipher.Billing.Software.Model.Request.OrderRequest;
import com.cipher.Billing.Software.Model.Request.PaymentRequest;
import com.cipher.Billing.Software.Model.Request.PaymentVerificationRequest;
import com.cipher.Billing.Software.Model.Response.OrderResponse;
import com.cipher.Billing.Software.Model.Response.PaymentResponse;
import com.cipher.Billing.Software.Service.Interface.OrderService;
import com.cipher.Billing.Software.Service.Interface.PaymentService;
import com.razorpay.RazorpayException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/payment")

public class PaymentController {

    @Autowired
    private PaymentService paymentService;

    @Autowired
    private OrderService orderService;

    @PostMapping("/create-order")
    public PaymentResponse createRazorOrder(@RequestBody PaymentRequest request) throws RazorpayException {
        return paymentService.createNewRazorOrder(request);
    }

    @PutMapping("/verify-payment")
    public OrderResponse verifyPayment(@RequestBody  PaymentVerificationRequest requet) {
        return orderService.verifyOrder(requet);
    }
}
