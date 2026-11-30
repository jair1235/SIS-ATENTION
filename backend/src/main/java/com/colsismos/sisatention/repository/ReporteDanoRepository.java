package com.colsismos.sisatention.repository;

// ReporteDanoRepository.java
import com.colsismos.sisatention.entity.ReporteDano;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ReporteDanoRepository extends JpaRepository<ReporteDano, Long> {
    List<ReporteDano> findByEstado(ReporteDano.EstadoReporte estado);
    List<ReporteDano> findBySismoId(Long sismoId);
}
