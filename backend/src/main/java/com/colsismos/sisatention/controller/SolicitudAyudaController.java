package com.colsismos.sisatention.controller;

import com.colsismos.sisatention.dto.SolicitudAyudaRequest;
import com.colsismos.sisatention.dto.SolicitudAyudaResponse;
import com.colsismos.sisatention.entity.SolicitudAyuda;
import com.colsismos.sisatention.entity.Usuario;
import com.colsismos.sisatention.repository.SolicitudAyudaRepository;
import com.colsismos.sisatention.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/solicitudes")
@CrossOrigin(origins = "http://localhost:5173")
public class SolicitudAyudaController {

    private static final BigDecimal LAT_MAX = new BigDecimal("90");
    private static final BigDecimal LNG_MAX = new BigDecimal("180");

    @Autowired
    private SolicitudAyudaRepository solicitudRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    // Listar todas (para el mapa), las más recientes primero
    @GetMapping
    @Transactional(readOnly = true)
    public List<SolicitudAyudaResponse> listar() {
        return solicitudRepository.findAll().stream()
                .sorted((a, b) -> b.getFechaCreacion().compareTo(a.getFechaCreacion()))
                .map(SolicitudAyudaResponse::from)
                .toList();
    }

    // Filtrar por estado (URGENTE, EN_CAMINO, RESUELTO)
    @GetMapping("/estado/{estado}")
    @Transactional(readOnly = true)
    public List<SolicitudAyudaResponse> listarPorEstado(@PathVariable SolicitudAyuda.EstadoSolicitud estado) {
        return solicitudRepository.findByEstado(estado).stream()
                .map(SolicitudAyudaResponse::from)
                .toList();
    }

    // Crear solicitud desde la interfaz
    @PostMapping
    @Transactional
    public ResponseEntity<?> crear(@RequestBody SolicitudAyudaRequest req) {
        if (req.usuarioId() == null) {
            return error("Debes seleccionar el usuario solicitante.");
        }
        Usuario usuario = usuarioRepository.findById(req.usuarioId()).orElse(null);
        if (usuario == null) {
            return error("El usuario solicitante no existe.");
        }
        if (req.categoria() == null) {
            return error("Debes elegir una categoría.");
        }
        if (req.descripcion() == null || req.descripcion().isBlank()) {
            return error("La descripción es obligatoria.");
        }
        if (req.latitud() == null || req.longitud() == null) {
            return error("Debes ubicar la solicitud en el mapa.");
        }
        if (req.latitud().abs().compareTo(LAT_MAX) > 0 || req.longitud().abs().compareTo(LNG_MAX) > 0) {
            return error("Las coordenadas están fuera de rango.");
        }

        SolicitudAyuda s = new SolicitudAyuda();
        s.setUsuarioSolicitante(usuario);
        s.setCategoria(req.categoria());
        s.setDescripcion(req.descripcion().trim());
        // La columna admite 8 decimales; evitamos errores por exceso de precisión
        s.setLatitud(req.latitud().setScale(8, java.math.RoundingMode.HALF_UP));
        s.setLongitud(req.longitud().setScale(8, java.math.RoundingMode.HALF_UP));
        s.setDireccionReferencia(req.direccionReferencia() == null || req.direccionReferencia().isBlank()
                ? null : req.direccionReferencia().trim());

        SolicitudAyuda guardada = solicitudRepository.save(s);
        return ResponseEntity.status(HttpStatus.CREATED).body(SolicitudAyudaResponse.from(guardada));
    }

    // Cambiar estado (para el match y el pin)
    @PatchMapping("/{id}/estado")
    @Transactional
    public ResponseEntity<SolicitudAyudaResponse> cambiarEstado(
            @PathVariable Long id,
            @RequestParam SolicitudAyuda.EstadoSolicitud nuevoEstado) {
        return solicitudRepository.findById(id)
                .map(s -> {
                    s.setEstado(nuevoEstado);
                    s.setFechaResolucion(nuevoEstado == SolicitudAyuda.EstadoSolicitud.RESUELTO
                            ? LocalDateTime.now() : null);
                    return ResponseEntity.ok(SolicitudAyudaResponse.from(solicitudRepository.save(s)));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    private ResponseEntity<Map<String, String>> error(String mensaje) {
        return ResponseEntity.badRequest().body(Map.of("message", mensaje));
    }
}
