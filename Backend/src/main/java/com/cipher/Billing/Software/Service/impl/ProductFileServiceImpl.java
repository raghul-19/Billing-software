package com.cipher.Billing.Software.Service.impl;

import com.cipher.Billing.Software.Service.Interface.ProductFileService;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

@Service

public class ProductFileServiceImpl implements ProductFileService {

    private static final String filePath=System.getProperty("user.dir")+"\\Billing-Software\\uploads\\products/";

    @Override
    public String addProductImage(MultipartFile file) throws IOException {
        String fileName= UUID.randomUUID().toString()+"_"+file.getOriginalFilename();
        Path path= Paths.get(filePath).resolve(fileName).normalize();
        Files.createDirectories(path.getParent());
        Files.write(path,file.getBytes());
        return "http://localhost:8080/files/products/"+fileName;
    }

    @Override
    public void deleteProductImage(String imageUrl) throws IOException {
        String basePath="http://localhost:8080/files/products/";
        String fileName=imageUrl.replace(basePath,"");
        Path path=Paths.get(filePath).resolve(fileName).normalize();
        Files.delete(path);
    }
}
