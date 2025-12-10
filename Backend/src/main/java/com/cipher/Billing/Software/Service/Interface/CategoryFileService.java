package com.cipher.Billing.Software.Service.Interface;

import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;

public interface CategoryFileService {

    public String uploadImageFiles(MultipartFile file) throws IOException;
    void deleteImageFiles(String httpPath) throws Exception;
}
