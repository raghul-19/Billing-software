package com.cipher.Billing.Software.Controller;

import com.cipher.Billing.Software.Model.Request.CategoryRequest;
import com.cipher.Billing.Software.Model.Response.CategoryResponse;
import com.cipher.Billing.Software.Service.Interface.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.util.List;

@RestController
public class CategoryController {

    @Autowired
    private CategoryService serviceLayer;

    @GetMapping("/test")
    public ResponseEntity<String> testing() {
        String path="http://localhost:8080/files/categories/test";
        String base="http://localhost:8080/files/categories/";
        String fileName=path.replace(base,"");
        return ResponseEntity.ok(fileName);
    }

    @GetMapping("/categories")
    public ResponseEntity<List<CategoryResponse>> getCategories() {
        List<CategoryResponse>categories=serviceLayer.provideAllTheCategories();
        return ResponseEntity.ok(categories);
    }

    @PostMapping("/admin/categories")
    public ResponseEntity<CategoryResponse> addNewCategory(@RequestPart("data") CategoryRequest newCategory, @RequestPart("file") MultipartFile file) throws IOException {
        CategoryResponse category=serviceLayer.addNewCategory(newCategory,file);
        return ResponseEntity.ok(category);
    }

    @DeleteMapping("/admin/categories/{category_id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteCategory(@PathVariable String category_id) {
        try {
            serviceLayer.deleteCategory(category_id);
        } catch(Exception e) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND,e.getMessage());
        }
    }
}
