package com.cipher.Billing.Software.Service.Interface;

import com.cipher.Billing.Software.Model.Request.PaymentRequest;
import com.cipher.Billing.Software.Model.Response.PaymentResponse;
import com.razorpay.RazorpayException;

public interface PaymentService {

    PaymentResponse createNewRazorOrder(PaymentRequest request) throws RazorpayException;
}
