package com.pharmacy.backend.config;

import com.pharmacy.backend.entity.Medicine;
import com.pharmacy.backend.entity.User;
import com.pharmacy.backend.repository.MedicineRepository;
import com.pharmacy.backend.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataSeeder {

    @Bean
    public CommandLineRunner seedData(UserRepository userRepository, MedicineRepository medicineRepository) {
        return args -> {
            if (userRepository.count() == 0) {
                User admin = new User();
                admin.setUsername("admin");
                admin.setPassword("admin123");
                admin.setRole("ADMIN");
                userRepository.save(admin);

                User emp = new User();
                emp.setUsername("employee");
                emp.setPassword("emp123");
                emp.setRole("EMPLOYEE");
                userRepository.save(emp);
            }

            if (medicineRepository.count() == 0) {
                String[] meds = {"Paracetamol", "Amoxicillin", "Ibuprofen", "Cetirizine", "Azithromycin"};
                double[] prices = {2.50, 15.00, 5.00, 3.50, 20.00};
                for (int i = 0; i < meds.length; i++) {
                    Medicine m = new Medicine();
                    m.setName(meds[i]);
                    m.setPrice(prices[i]);
                    m.setStockQuantity(100);
                    medicineRepository.save(m);
                }
            }
        };
    }
}
