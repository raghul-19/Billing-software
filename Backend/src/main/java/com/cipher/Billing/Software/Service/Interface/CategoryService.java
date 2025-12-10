package com.cipher.Billing.Software.Service.Interface;

import com.cipher.Billing.Software.Model.Request.CategoryRequest;
import com.cipher.Billing.Software.Model.Response.CategoryResponse;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

public interface CategoryService {

    public CategoryResponse addNewCategory(CategoryRequest newCategory, MultipartFile file) throws IOException;
    public List<CategoryResponse> provideAllTheCategories();
    public void deleteCategory(String categoryId) throws Exception;
}
