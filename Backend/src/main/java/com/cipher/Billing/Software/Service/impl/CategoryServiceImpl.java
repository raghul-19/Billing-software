package com.cipher.Billing.Software.Service.impl;

import com.cipher.Billing.Software.Entity.CategoryEntity;
import com.cipher.Billing.Software.Model.Request.CategoryRequest;
import com.cipher.Billing.Software.Model.Response.CategoryResponse;
import com.cipher.Billing.Software.Repository.CategoryRepository;
import com.cipher.Billing.Software.Service.Interface.CategoryFileService;
import com.cipher.Billing.Software.Service.Interface.CategoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service

public class CategoryServiceImpl implements CategoryService {

    @Autowired
    private CategoryRepository categoryRepository;

    @Autowired
    private CategoryFileService fileService;

    private CategoryEntity generateEntity(CategoryRequest categoryRequest,MultipartFile file) throws IOException {
        String imgUrl=fileService.uploadImageFiles(file);
        CategoryEntity entity=CategoryEntity.builder()
                .category_id(UUID.randomUUID().toString())
                .name(categoryRequest.getName())
                .description(categoryRequest.getDescription())
                .bgColor(categoryRequest.getColor())
                .imgUrl(imgUrl)
                .build();
        return entity;
    }
    private CategoryResponse generateCategoryResponse(CategoryEntity entity) {
        CategoryResponse response=CategoryResponse.builder()
                .categoryId(entity.getCategory_id())
                .name(entity.getName())
                .description(entity.getDescription())
                .bgColor(entity.getBgColor())
                .createdAt(entity.getCreateAt())
                .updatedAt(entity.getUpdatedAt())
                .imgUrl(entity.getImgUrl())
                .items(entity.getItems())
                .build();
        return response;
    }
    @Override
    public CategoryResponse addNewCategory(CategoryRequest newCategory, MultipartFile file) throws IOException {
        return generateCategoryResponse(categoryRepository.save(generateEntity(newCategory,file)));
    }

    @Override
    public List<CategoryResponse> provideAllTheCategories() {
        return categoryRepository.findAll().stream().map(entity -> generateCategoryResponse(entity)).collect(Collectors.toList());
    }

    @Override
    public void deleteCategory(String categoryId) throws Exception{
        CategoryEntity loadedEntity=categoryRepository.getCategoryByCategoryId(categoryId);
        if(loadedEntity!=null) {
            fileService.deleteImageFiles(loadedEntity.getImgUrl());
            categoryRepository.deleteById(loadedEntity.getId());
        } else {
            throw new Exception("Resource Not Found to be deleted");
        }
    }
}
    