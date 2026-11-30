package com.colsismos.sisatention.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "ofertas_apoyo")
public class OfertaApoyo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "solicitud_id", nullable = false)
    private SolicitudAyuda solicitud;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "voluntario_id", nullable = false)
    private Usuario voluntario;

    @Column(name = "recursos_ofrecidos", length = 255)
    private String recursosOfrecidos;

    @Column(columnDefinition = "TEXT")
    private String mensaje;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private EstadoOferta estado = EstadoOferta.POSTULADO;

    @Column(name = "fecha_postulacion")
    private LocalDateTime fechaPostulacion = LocalDateTime.now();

    public enum EstadoOferta {
        POSTULADO, ACEPTADO, RECHAZADO, COMPLETADO
    }

    // Getters y setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public SolicitudAyuda getSolicitud() { return solicitud; }
    public void setSolicitud(SolicitudAyuda solicitud) { this.solicitud = solicitud; }
    public Usuario getVoluntario() { return voluntario; }
    public void setVoluntario(Usuario voluntario) { this.voluntario = voluntario; }
    public String getRecursosOfrecidos() { return recursosOfrecidos; }
    public void setRecursosOfrecidos(String recursosOfrecidos) { this.recursosOfrecidos = recursosOfrecidos; }
    public String getMensaje() { return mensaje; }
    public void setMensaje(String mensaje) { this.mensaje = mensaje; }
    public EstadoOferta getEstado() { return estado; }
    public void setEstado(EstadoOferta estado) { this.estado = estado; }
    public LocalDateTime getFechaPostulacion() { return fechaPostulacion; }
    public void setFechaPostulacion(LocalDateTime fechaPostulacion) { this.fechaPostulacion = fechaPostulacion; }
}