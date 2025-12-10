package com.cipher.Billing.Software.Model.Response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Builder
@AllArgsConstructor
@NoArgsConstructor
@Data
public class DashBoardResponse {

    private String dashBoardId;
    private Double todaySales;
    private Long orderCount;
    private List<OrderResponse> todayOrders;

}
