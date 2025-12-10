package com.cipher.Billing.Software.Configuration;


import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration

public class FileConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        String categoryPath=System.getProperty("user.dir")+"\\Billing-Software\\uploads\\categories\\";
        String productPath=System.getProperty("user.dir")+"\\Billing-Software\\uploads\\products\\";
        registry
                .addResourceHandler("/files/categories/**")
                .addResourceLocations("file:"+categoryPath);
        registry
                .addResourceHandler("/files/products/**")
                .addResourceLocations("file:"+productPath);
    }
}
