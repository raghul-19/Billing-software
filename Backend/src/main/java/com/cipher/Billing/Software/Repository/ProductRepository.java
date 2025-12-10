package com.cipher.Billing.Software.Repository;

import com.cipher.Billing.Software.Entity.ProductEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface ProductRepository extends JpaRepository<ProductEntity,Integer> {

    @Query("Select c from ProductEntity c where c.productId=:id")
    public Optional<ProductEntity> findProductByProductIds(@Param("id") String productId);
}
