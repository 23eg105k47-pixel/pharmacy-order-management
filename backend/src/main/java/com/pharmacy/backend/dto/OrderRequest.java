package com.pharmacy.backend.dto;

import lombok.Data;
import java.util.List;

@Data
public class OrderRequest {
    private Long customerId;
    private Long employeeId;
    private List<OrderItemRequest> items;
}
