package com.krushibajarsamiti;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Krushi Bajar Samiti (APMC) Malvan - Main Spring Boot Application
 * Serves REST APIs on http://localhost:8080/api/*
 * कृषी उत्पन्न बाजार समिती मालवण, जि. सिंधुदुर्ग
 */
@SpringBootApplication
public class KrushiBajarSamitiApplication {

    public static void main(String[] args) {
        SpringApplication.run(KrushiBajarSamitiApplication.class, args);
        System.out.println("=================================================================");
        System.out.println("🌾 KRUSHI BAJAR SAMITI (APMC) MALVAN BACKEND STARTED SUCCESSFULLY!");
        System.out.println("🚀 REST APIs live at: http://localhost:8080/api");
        System.out.println("📍 Region: Malvan, Sindhudurg, Konkan, Maharashtra");
        System.out.println("=================================================================");
    }
}
