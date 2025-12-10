package com.cipher.Billing.Software.Repository;

import com.cipher.Billing.Software.Entity.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<UserEntity,Integer> {

    @Query("Select c from UserEntity c where c.email=:email")
    public Optional<UserEntity>getUserByEmail(@Param("email") String email);

    @Query("Select c from UserEntity c where c.user_id=:userId")
    public Optional<UserEntity>getUserbyUserId(@Param("userId") String userId);
}
