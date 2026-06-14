package com.example.mlriskbackend.controller;
import java.util.LinkedHashMap;
import java.util.Map;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
public class riskcontroller {
        @GetMapping("/pregnancy")
        public String pregnancy(
                        @RequestParam String type,
                        @RequestParam int age,
                        @RequestParam int height,
                        @RequestParam int weight,
                        @RequestParam int BMI,
                        @RequestParam int systolicbp,
                        @RequestParam int diastolicbp,
                        @RequestParam int bloodsugar,
                        @RequestParam int bodytemperature,
                        @RequestParam int numberofweeks,
                        @RequestParam int hemoglobin) {
                Map<String, Object> requestBody = new LinkedHashMap<>();
                requestBody.put("type", type);
                requestBody.put("age", age);
                requestBody.put("height", height);
                requestBody.put("weight", weight);
                requestBody.put("BMI", BMI);
                requestBody.put("systolicbp", systolicbp);
                requestBody.put("diastolicbp", diastolicbp);
                requestBody.put("bloodsugar", bloodsugar);
                requestBody.put("bodytemperature", bodytemperature);
                requestBody.put("numberofweeks", numberofweeks);
                requestBody.put("hemoglobin", hemoglobin);
                String flaskUrl = "http://localhost:5000/diabetes";

                RestTemplate restTemplate = new RestTemplate();

                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_JSON);
                HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);
                ResponseEntity<String> response = restTemplate.postForEntity(flaskUrl, entity, String.class);
                return response.getBody();
        }
        @GetMapping("/diabetes")
        public String diabetes(
                        @RequestParam String type,
                        @RequestParam int age,
                        @RequestParam int height,
                        @RequestParam int weight,
                        @RequestParam int BMI,
                        @RequestParam int systolicbp,
                        @RequestParam int diastolicbp,
                        @RequestParam int bloodsugar,
                        @RequestParam int cholesterol,
                        @RequestParam int heartrate,
                        @RequestParam int oxygenlevel) {

                Map<String, Object> requestBody = new LinkedHashMap<>();
                requestBody.put("type", type);
                requestBody.put("age", age);
                requestBody.put("height", height);
                requestBody.put("weight", weight);
                requestBody.put("BMI", BMI);
                requestBody.put("systolicbp", systolicbp);
                requestBody.put("diastolicbp", diastolicbp);
                requestBody.put("bloodsugar", bloodsugar);
                requestBody.put("cholesterol", cholesterol);
                requestBody.put("heartrate", heartrate);
                requestBody.put("oxygenlevel", oxygenlevel);
                String flaskUrl = "http://localhost:5000/diabetes";
                RestTemplate restTemplate = new RestTemplate();
                HttpHeaders headers = new HttpHeaders();
                headers.setContentType(MediaType.APPLICATION_JSON);
                HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);
                ResponseEntity<String> response = restTemplate.postForEntity(flaskUrl, entity, String.class);
                return response.getBody();
        }
}