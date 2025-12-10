package com.cipher.Billing.Software.Controller;


import com.cipher.Billing.Software.Model.Response.DashBoardResponse;
import com.cipher.Billing.Software.Model.Response.OrderResponse;
import com.cipher.Billing.Software.Service.Interface.OrderService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@RestController
@RequestMapping("/dashboard")
public class DashboardController {

    @Autowired
    private OrderService orderService;

    @GetMapping
    public DashBoardResponse getDashboardDetails() {

        LocalDate date=LocalDate.now();
        LocalDateTime start=date.atStartOfDay();
        LocalDateTime end=start.plusDays(1);

        return DashBoardResponse.builder()
                .todaySales(orderService.getTodaySales(start,end))
                .orderCount(orderService.getTodayOrderCount(start,end))
                .todayOrders(orderService.getTodayOrders(start,end))
                .dashBoardId(UUID.randomUUID().toString())
                .build();
    }
}
