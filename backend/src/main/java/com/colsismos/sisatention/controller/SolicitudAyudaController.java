package com.colsismos.sisatention.controller;

import com.colsismos.sisatention.entity.SolicitudAyuda;
import com.colsismos.sisatention.repository.SolicitudAyudaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/solicitudes")
@CrossOrigin(origins = "http://localhost:5173")
public class SolicitudAyudaController {

    @Autowired
    private SolicitudAyudaRepository solicitudRepository;

    // Listar todas (para el mapa)
    @GetMapping
    public List<SolicitudAyuda> listar() {
        return solicitudRepository.findAll();
    }

    // Filtrar por estado (URGENTE, EN_CAMINO, RESUELTO)
    @GetMapping("/estado/{estado}")
    public List<SolicitudAyuda> listarPorEstado(@PathVariable SolicitudAyuda.EstadoSolicitud estado) {
        return solicitudRepository.findByEstado(estado);
    }

    // Crear solicitud
    @PostMapping
    public SolicitudAyuda crear(@RequestBody SolicitudAyuda solicitud) {
        return solicitudRepository.save(solicitud);
    }

    // Cambiar estado (para el match y el pin)
    @PatchMapping("/{id}/estado")
    public ResponseEntity<SolicitudAyuda> cambiarEstado(
            @PathVariable Long id,
            @RequestParam SolicitudAyuda.EstadoSolicitud nuevoEstado) {
        return solicitudRepository.findById(id)
                .map(s -> {
                    s.setEstado(nuevoEstado);
                    return ResponseEntity.ok(solicitudRepository.save(s));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}