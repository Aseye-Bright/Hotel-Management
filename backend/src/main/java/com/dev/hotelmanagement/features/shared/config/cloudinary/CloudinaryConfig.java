package com.dev.hotelmanagement.features.shared.config.cloudinary;

import com.cloudinary.Cloudinary;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.HashMap;
import java.util.Map;

import static com.dev.hotelmanagement.features.shared.constants.CloudinaryConstants.*;

@Configuration
public class CloudinaryConfig {

    @Value("${app.cloudinary.api.key}")
    private String apiKey;

    @Value("${app.cloudinary.api.secret}")
    private String apiSecret;

    @Value("${app.cloudinary.cloud.name}")
    private String cloudName;

    @Bean
    public Cloudinary cloudinary() {
        Map<String, Object> config = new HashMap<>();
        config.put(CLOUD_NAME, cloudName);
        config.put(API_KEY, apiKey);
        config.put(API_SECRET, apiSecret);
        return new Cloudinary(config);
    }
}
