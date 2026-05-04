package com.zangoh.workstation.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "customers")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Customer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "customer_number", unique = true)
    private String customerNumber;

    private String name;
    private String address;
    private String city;
    private String state;
    private String zip;
    private String country;

    @Column(name = "avatar_initial")
    private String avatarInitial;
}
