package com.cipher.Billing.Software.Repository;


import com.cipher.Billing.Software.Entity.OrderEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository

public interface OrderRepository extends JpaRepository<OrderEntity,Integer> {

    @Query("Select c from OrderEntity c where c.orderId=:id")
    public Optional<OrderEntity> getOrderById(@Param("id") String orderId);

    @Query("Select o from OrderEntity o  order by o.createdAt DESC")
    public List<OrderEntity> getLatestOrders();

    @Query("Select SUM(o.grandTotal) from OrderEntity o where o.createdAt>=:start AND o.createdAt<:end")
    public Double getTodaySales(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    @Query("Select COUNT(o) from OrderEntity o where o.createdAt>=:start AND o.createdAt<:end")
    public Long getTodayOrderCount(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end);

    @Query("Select o from OrderEntity o where o.createdAt>=:start AND o.createdAt<:end order by o.createdAt DESC")
    public Page<OrderEntity> getTodayOrders(@Param("start") LocalDateTime start, @Param("end") LocalDateTime end, Pageable page);

}
