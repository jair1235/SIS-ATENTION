package com.colsismos.sisatention.dto;

import com.colsismos.sisatention.entity.SolicitudAyuda;

import java.math.BigDecimal;
import java.time.LocalDateTime;

/** Representación segura de una solicitud (sin datos sensibles del usuario). */
public record SolicitudAyudaResponse(
        Long id,
        SolicitudAyuda.Categoria categoria,
        String descripcion,
        BigDecimal latitud,
        BigDecimal longitud,
        String direccionReferencia,
        SolicitudAyuda.EstadoSolicitud estado,
        Long solicitanteId,
        String solicitanteNombre,
        LocalDateTime fechaCreacion,
        LocalDateTime fechaResolucion
) {
    public static SolicitudAyudaResponse from(SolicitudAyuda s) {
        return new SolicitudAyudaResponse(
                s.getId(),
                s.getCategoria(),
                s.getDescripcion(),
                s.getLatitud(),
                s.getLongitud(),
                s.getDireccionReferencia(),
                s.getEstado(),
                s.getUsuarioSolicitante().getId(),
                s.getUsuarioSolicitante().getNombre(),
                s.getFechaCreacion(),
                s.getFechaResolucion()
        );
    }
}
