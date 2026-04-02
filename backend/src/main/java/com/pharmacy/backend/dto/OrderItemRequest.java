package com.pharmacy.backend.dto;

import lombok.Data;

@Data
public class OrderItemRequest {
    private Long medicineId;
    private Integer quantity;
}
