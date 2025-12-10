package com.cipher.Billing.Software.Repository;

import com.cipher.Billing.Software.Entity.CategoryEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository

public interface CategoryRepository extends JpaRepository<CategoryEntity,Integer> {

    @Query("Select c from CategoryEntity c where c.category_id=:categoryId")
    public CategoryEntity getCategoryByCategoryId(String categoryId);

    @Modifying
    @Transactional
    @Query(value="Update product_category set items=items+1 where category_id=:id",nativeQuery = true)
    public void incrementCategoryCount(@Param("id") String categoryId);

    @Modifying
    @Transactional
    @Query(value="Update product_category set items=items-1 where category_id=:id",nativeQuery = true)
    public void decrementCategoryCount(@Param("id") String categoryId);
}

