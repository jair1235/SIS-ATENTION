package com.colsismos.sisatention.repository;
import com.colsismos.sisatention.entity.Sismo;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SismoRepository extends JpaRepository<Sismo, Long> {

}