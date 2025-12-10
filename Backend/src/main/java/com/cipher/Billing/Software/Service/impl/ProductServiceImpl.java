package com.cipher.Billing.Software.Service.impl;

import com.cipher.Billing.Software.Entity.ProductEntity;
import com.cipher.Billing.Software.Model.Request.ProductRequest;
import com.cipher.Billing.Software.Model.Response.ProductResponse;
import com.cipher.Billing.Software.Repository.CategoryRepository;
import com.cipher.Billing.Software.Repository.ProductRepository;
import com.cipher.Billing.Software.Service.Interface.ProductFileService;
import com.cipher.Billing.Software.Service.Interface.ProductService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.util.List;
import java.util.UUID;

@Service

public class ProductServiceImpl implements ProductService {

    @Autowired
    private ProductFileService productFileService;

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private CategoryRepository categoryRepository;

    private ProductEntity generateProductEntity(ProductRequest product,MultipartFile file) throws IOException {
        return ProductEntity.builder()
                .name(product.getName())
                .price(product.getPrice())
                .productId(UUID.randomUUID().toString())
                .description(product.getDescription())
                .category(categoryRepository.getCategoryByCategoryId(product.getCategoryId()))
                .imageUrl(productFileService.addProductImage(file))
                .build();
    }

    private ProductResponse generateProductResponse(ProductEntity product) {
        return ProductResponse.builder()
                .name(product.getName())
                .productId(product.getProductId())
                .description(product.getDescription())
                .price(product.getPrice())
                .createdAt(product.getCreatedAt())
                .updatedAt(product.getUpdatedAt())
                .imageUrl(product.getImageUrl())
                .categoryName(product.getCategory().getName())
                .categoryId(product.getCategory().getCategory_id())
                .build();
    }
    @Override
    public List<ProductResponse> getAllTheProducts() {

        return productRepository.findAll().stream().map(product -> generateProductResponse(product)).toList();
    }

    @Override
    public ProductResponse addNewProduct(ProductRequest productRequest, MultipartFile file) throws IOException {
        ProductEntity product= productRepository.save(generateProductEntity(productRequest,file));
        categoryRepository.incrementCategoryCount(product.getCategory().getCategory_id());
        return generateProductResponse(product);
    }

    @Override
    public void deleteTheProduct(String productId) {
        ProductEntity product=productRepository.findProductByProductIds(productId).orElseThrow(() ->  new ResponseStatusException(HttpStatus.NOT_FOUND,"Data not found"));
        categoryRepository.decrementCategoryCount(product.getCategory().getCategory_id());
        productRepository.deleteById(product.getId());
    }
}
