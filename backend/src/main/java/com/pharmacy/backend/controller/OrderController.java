package com.pharmacy.backend.controller;

import com.pharmacy.backend.dto.OrderRequest;
import com.pharmacy.backend.dto.OrderItemRequest;
import com.pharmacy.backend.entity.*;
import com.pharmacy.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    @Autowired
    private OrderRepository orderRepository;
    @Autowired
    private CustomerRepository customerRepository;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private MedicineRepository medicineRepository;

    @GetMapping
    public List<Order> getAllOrders() {
        return orderRepository.findAllByOrderByOrderDateDesc();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Order> getOrderById(@PathVariable Long id) {
        return orderRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @Transactional
    public ResponseEntity<?> createOrder(@RequestBody OrderRequest request) {
        Order order = new Order();
        
        Customer cust = customerRepository.findById(request.getCustomerId())
                .orElseThrow(() -> new RuntimeException("Customer not found"));
        order.setCustomer(cust);
        
        if (request.getEmployeeId() != null) {
            User emp = userRepository.findById(request.getEmployeeId()).orElse(null);
            order.setEmployee(emp);
        }
        
        order.setOrderDate(LocalDateTime.now());
        
        List<OrderItem> items = new ArrayList<>();
        double totalAmount = 0.0;
        
        for (OrderItemRequest reqItem : request.getItems()) {
            Medicine med = medicineRepository.findById(reqItem.getMedicineId())
                    .orElseThrow(() -> new RuntimeException("Medicine not found"));
            
            if (med.getStockQuantity() < reqItem.getQuantity()) {
                return ResponseEntity.badRequest().body("Not enough stock for " + med.getName());
            }
            
            med.setStockQuantity(med.getStockQuantity() - reqItem.getQuantity());
            medicineRepository.save(med);
            
            OrderItem item = new OrderItem();
            item.setOrder(order);
            item.setMedicine(med);
            item.setQuantity(reqItem.getQuantity());
            item.setPrice(med.getPrice());
            
            totalAmount += (med.getPrice() * reqItem.getQuantity());
            items.add(item);
        }
        
        order.setTotalAmount(totalAmount);
        order.setItems(items);
        
        Order savedOrder = orderRepository.save(order);
        return ResponseEntity.ok(savedOrder);
    }
}
