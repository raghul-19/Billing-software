package com.cipher.Billing.Software.Service.impl;

import com.cipher.Billing.Software.Model.Request.PaymentRequest;
import com.cipher.Billing.Software.Model.Response.PaymentResponse;
import com.cipher.Billing.Software.Service.Interface.PaymentService;
import com.nimbusds.jose.shaded.gson.JsonObject;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import org.json.JSONObject;
import org.springframework.stereotype.Service;

@Service

public class PaymentServiceImpl implements PaymentService {

    private static final String key_id="rzp_test_PwHmE1iRQNzPf2";
    private static final String secret_key="aqaDfTdMx5eeZcUPpCY8Q6WS";
    @Override
    public PaymentResponse createNewRazorOrder(PaymentRequest request) throws RazorpayException {
        RazorpayClient razorpayClient=new RazorpayClient(key_id,secret_key);
        JSONObject orderRequest=new JSONObject();
        orderRequest.put("amount",(request.getAmount())*100);
        orderRequest.put("currency",request.getCurrency());
        orderRequest.put("receipt","ORD_rcpt_"+System.currentTimeMillis());
        orderRequest.put("payment_capture",1);

        Order order=razorpayClient.orders.create(orderRequest);
        return PaymentResponse.builder()
                .razorOrderId(order.get("id"))
                .entity(order.get("entity"))
                .amount(order.get("amount"))
                .currency(order.get("currency"))
                .receipt(order.get("receipt"))
                .createdAt(order.get("created_at"))
                .build();

    }
}
