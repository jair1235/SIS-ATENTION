package com.colsismos.sisatention.dto;

import com.colsismos.sisatention.entity.SolicitudAyuda;

import java.math.BigDecimal;

/** Datos que envía el frontend para crear una solicitud de ayuda. */
public record SolicitudAyudaRequest(
        Long usuarioId,
        SolicitudAyuda.Categoria categoria,
        String descripcion,
        BigDecimal latitud,
        BigDecimal longitud,
        String direccionReferencia
) {
}
