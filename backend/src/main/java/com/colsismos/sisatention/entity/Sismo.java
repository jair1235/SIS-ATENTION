package com.colsismos.sisatention.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "sismos")
public class Sismo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "fecha_hora", nullable = false)
    private LocalDateTime fechaHora;

    @Column(nullable = false, precision = 4, scale = 2)
    private BigDecimal magnitud;

    @Column(precision = 6, scale = 2)
    private BigDecimal profundidad;

    @Column(nullable = false, precision = 10, scale = 8)
    private BigDecimal latitud;

    @Column(nullable = false, precision = 11, scale = 8)
    private BigDecimal longitud;

    @Column(name = "municipios_afectados", columnDefinition = "TEXT")
    private String municipiosAfectados;

    @Enumerated(EnumType.STRING)
    @Column(name = "nivel_alerta", nullable = false)
    private NivelAlerta nivelAlerta;

    @Column(name = "fuente_oficial", length = 150)
    private String fuenteOficial;

    @Column(name = "fecha_registro")
    private LocalDateTime fechaRegistro = LocalDateTime.now();

    public enum NivelAlerta {
        VERDE, AMARILLA, NARANJA, ROJA
    }

    // Getters y setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public LocalDateTime getFechaHora() { return fechaHora; }
    public void setFechaHora(LocalDateTime fechaHora) { this.fechaHora = fechaHora; }
    public BigDecimal getMagnitud() { return magnitud; }
    public void setMagnitud(BigDecimal magnitud) { this.magnitud = magnitud; }
    public BigDecimal getProfundidad() { return profundidad; }
    public void setProfundidad(BigDecimal profundidad) { this.profundidad = profundidad; }
    public BigDecimal getLatitud() { return latitud; }
    public void setLatitud(BigDecimal latitud) { this.latitud = latitud; }
    public BigDecimal getLongitud() { return longitud; }
    public void setLongitud(BigDecimal longitud) { this.longitud = longitud; }
    public String getMunicipiosAfectados() { return municipiosAfectados; }
    public void setMunicipiosAfectados(String municipiosAfectados) { this.municipiosAfectados = municipiosAfectados; }
    public NivelAlerta getNivelAlerta() { return nivelAlerta; }
    public void setNivelAlerta(NivelAlerta nivelAlerta) { this.nivelAlerta = nivelAlerta; }
    public String getFuenteOficial() { return fuenteOficial; }
    public void setFuenteOficial(String fuenteOficial) { this.fuenteOficial = fuenteOficial; }
    public LocalDateTime getFechaRegistro() { return fechaRegistro; }
    public void setFechaRegistro(LocalDateTime fechaRegistro) { this.fechaRegistro = fechaRegistro; }
}
