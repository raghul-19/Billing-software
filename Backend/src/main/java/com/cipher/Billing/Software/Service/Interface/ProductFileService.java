package com.cipher.Billing.Software.Service.Interface;


import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

public interface ProductFileService {

    String addProductImage(MultipartFile file) throws IOException;
    void deleteProductImage(String imageUrl) throws IOException;
}
