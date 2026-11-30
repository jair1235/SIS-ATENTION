// SolicitudAyudaRepository.java
package com.colsismos.sisatention.repository;
import com.colsismos.sisatention.entity.SolicitudAyuda;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SolicitudAyudaRepository extends JpaRepository<SolicitudAyuda, Long> {
    List<SolicitudAyuda> findByEstado(SolicitudAyuda.EstadoSolicitud estado);
    List<SolicitudAyuda> findByCategoria(SolicitudAyuda.Categoria categoria);
}