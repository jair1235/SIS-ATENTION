package com.colsismos.sisatention.entity;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "reportes_dano")
public class ReporteDano {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "usuario_id", nullable = false)
    private Usuario usuario;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "sismo_id", nullable = false)
    private Sismo sismo;

    @Enumerated(EnumType.STRING)
    @Column(name = "tipo_afectacion", nullable = false)
    private TipoAfectacion tipoAfectacion;

    @Enumerated(EnumType.STRING)
    @Column(name = "nivel_gravedad", nullable = false)
    private NivelGravedad nivelGravedad;

    @Column(columnDefinition = "TEXT")
    private String descripcion;

    @Column(precision = 10, scale = 8)
    private BigDecimal latitud;

    @Column(precision = 11, scale = 8)
    private BigDecimal longitud;

    @Column(name = "evidencia_url", length = 500)
    private String evidenciaUrl;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private EstadoReporte estado = EstadoReporte.PENDIENTE;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "verificado_por")
    private Usuario verificadoPor;

    @Column(name = "fecha_reporte")
    private LocalDateTime fechaReporte = LocalDateTime.now();

    @Column(name = "fecha_verificacion")
    private LocalDateTime fechaVerificacion;

    public enum TipoAfectacion {
        VIVIENDA, VIA, PERSONA, INFRAESTRUCTURA, OTRO
    }

    public enum NivelGravedad {
        LEVE, MODERADO, GRAVE, CRITICO
    }

    public enum EstadoReporte {
        PENDIENTE, VERIFICADO, RECHAZADO
    }

    // Getters y setters (omito por brevedad, pero debes generarlos todos)
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Usuario getUsuario() { return usuario; }
    public void setUsuario(Usuario usuario) { this.usuario = usuario; }
    public Sismo getSismo() { return sismo; }
    public void setSismo(Sismo sismo) { this.sismo = sismo; }
    public TipoAfectacion getTipoAfectacion() { return tipoAfectacion; }
    public void setTipoAfectacion(TipoAfectacion tipoAfectacion) { this.tipoAfectacion = tipoAfectacion; }
    public NivelGravedad getNivelGravedad() { return nivelGravedad; }
    public void setNivelGravedad(NivelGravedad nivelGravedad) { this.nivelGravedad = nivelGravedad; }
    public String getDescripcion() { return descripcion; }
    public void setDescripcion(String descripcion) { this.descripcion = descripcion; }
    public BigDecimal getLatitud() { return latitud; }
    public void setLatitud(BigDecimal latitud) { this.latitud = latitud; }
    public BigDecimal getLongitud() { return longitud; }
    public void setLongitud(BigDecimal longitud) { this.longitud = longitud; }
    public String getEvidenciaUrl() { return evidenciaUrl; }
    public void setEvidenciaUrl(String evidenciaUrl) { this.evidenciaUrl = evidenciaUrl; }
    public EstadoReporte getEstado() { return estado; }
    public void setEstado(EstadoReporte estado) { this.estado = estado; }
    public Usuario getVerificadoPor() { return verificadoPor; }
    public void setVerificadoPor(Usuario verificadoPor) { this.verificadoPor = verificadoPor; }
    public LocalDateTime getFechaReporte() { return fechaReporte; }
    public void setFechaReporte(LocalDateTime fechaReporte) { this.fechaReporte = fechaReporte; }
    public LocalDateTime getFechaVerificacion() { return fechaVerificacion; }
    public void setFechaVerificacion(LocalDateTime fechaVerificacion) { this.fechaVerificacion = fechaVerificacion; }
}