package com.cipher.Billing.Software.Controller;

import com.cipher.Billing.Software.Model.Request.ProductRequest;
import com.cipher.Billing.Software.Model.Response.ProductResponse;
import com.cipher.Billing.Software.Service.Interface.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
public class ProductController {

    @Autowired
    private ProductService productService;

    @GetMapping("/products")
    public ResponseEntity<List<ProductResponse>> getProducts() {
        return ResponseEntity.ok(productService.getAllTheProducts());
    }

    @PostMapping("/admin/products")
    public ResponseEntity<ProductResponse> addNewProduct(@RequestPart("data") ProductRequest product, @RequestPart("file") MultipartFile file) throws IOException {
        return ResponseEntity.ok(productService.addNewProduct(product,file));
    }

    @DeleteMapping("/admin/products/{productId}")
    public void deleteProduct(@PathVariable String productId) {
        productService.deleteTheProduct(productId);
    }
}
