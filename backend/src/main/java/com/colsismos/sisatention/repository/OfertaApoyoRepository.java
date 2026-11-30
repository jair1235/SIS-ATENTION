package com.colsismos.sisatention.repository;

// OfertaApoyoRepository.java
import com.colsismos.sisatention.entity.OfertaApoyo;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface OfertaApoyoRepository extends JpaRepository<OfertaApoyo, Long> {
    List<OfertaApoyo> findBySolicitudId(Long solicitudId);
    List<OfertaApoyo> findByVoluntarioId(Long voluntarioId);
}