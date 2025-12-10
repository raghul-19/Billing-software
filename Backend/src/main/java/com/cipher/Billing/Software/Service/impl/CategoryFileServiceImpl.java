package com.cipher.Billing.Software.Service.impl;

import com.cipher.Billing.Software.Service.Interface.CategoryFileService;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

@Service

public class CategoryFileServiceImpl implements CategoryFileService {
    private static final String categoryDirectory=System.getProperty("user.dir")+"\\Billing-Software\\uploads\\categories/";
    @Override
    public String uploadImageFiles(MultipartFile file) throws IOException {
        String encryptedName= UUID.randomUUID().toString()+"_"+file.getOriginalFilename();
        Path filePath= Paths.get(categoryDirectory).resolve(encryptedName).normalize();
        Files.createDirectories(filePath.getParent());
        Files.write(filePath,file.getBytes());
        String imgUrl="http://localhost:8080/files/categories/"+encryptedName;
        return imgUrl;
    }

    @Override
    public void deleteImageFiles(String httpPath) throws IOException {
        String basePath="http://localhost:8080/files/categories/";
        String fileName=httpPath.replace(basePath,"");
        Path filePath=Paths.get(categoryDirectory).resolve(fileName).normalize();
        Files.deleteIfExists(filePath);

    }
}
