package com.microservices.controller;

import com.microservices.model.Categoria;
import com.microservices.repository.CategoriaRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categorias")
public class CategoriaController {
    
    private final CategoriaRepository repository;
    
    public CategoriaController(CategoriaRepository repository) {
        this.repository = repository;
    }
    
    // LISTAR TODAS LAS CATEGORÍAS
    @GetMapping
    public List<Categoria> listar() {
        return repository.findAll();
    }
    
    // BUSCAR CATEGORÍA POR ID
    @GetMapping("/{id}")
    public ResponseEntity<Categoria> obtenerPorId(@PathVariable Long id) {
        if (id == null) {
            return ResponseEntity.badRequest().build();
        }
        return repository.findById(id)
                .map(ResponseEntity::ok)  // si existe -> 200 OK
                .orElse(ResponseEntity.notFound().build());  // si no existe -> 404
    }
    
    // CREAR CATEGORÍA
    @PostMapping
    public Categoria crear(@RequestBody Categoria categoria) {
        if (categoria == null) {
            throw new IllegalArgumentException("La categoría no puede ser nula");
        }
        return repository.save(categoria);
    }
    
    // ACTUALIZAR CATEGORÍA
    @PutMapping("/{id}")
    public ResponseEntity<Categoria> actualizar(@PathVariable Long id, @RequestBody Categoria datosCategoria) {
        if (id == null) {
            return ResponseEntity.badRequest().build();
        }
        if (datosCategoria == null || datosCategoria.getNombre() == null || datosCategoria.getNombre().trim().isEmpty()) {
            return ResponseEntity.badRequest().build();
        }
        
        return repository.findById(id)
                .map(categoriaExistente -> {
                    categoriaExistente.setNombre(datosCategoria.getNombre().trim());
                    Categoria categoriaActualizada = repository.save(categoriaExistente);
                    return ResponseEntity.ok(categoriaActualizada);
                })
                .orElse(ResponseEntity.notFound().build());
    }
    
    // ELIMINAR CATEGORÍA
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminar(@PathVariable Long id) {
        if (id == null) {
            return ResponseEntity.badRequest().build();
        }
        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
