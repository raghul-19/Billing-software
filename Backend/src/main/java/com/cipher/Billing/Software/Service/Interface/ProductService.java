package com.cipher.Billing.Software.Service.Interface;

import com.cipher.Billing.Software.Model.Request.ProductRequest;
import com.cipher.Billing.Software.Model.Response.ProductResponse;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

public interface ProductService {

    List<ProductResponse> getAllTheProducts();
    ProductResponse addNewProduct(ProductRequest productRequest, MultipartFile file) throws IOException;
    void deleteTheProduct(String productId);
}
