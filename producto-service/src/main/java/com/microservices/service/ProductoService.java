package com.microservices.service;

import com.microservices.client.CategoriaClient;
import com.microservices.client.ProductoResponse;
import com.microservices.dto.Categoria;
import com.microservices.model.Producto;
import com.microservices.repository.ProductoRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProductoService {
    
    @Autowired
    private ProductoRepository productoRepository;
    
    @Autowired
    private CategoriaClient categoriaClient;
    
    public List<Producto> listarTodos() {
        return productoRepository.findAll();
    }
    
    public ProductoResponse obtenerPorId(Long id) {
        Producto producto = productoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado con ID: " + id));
        
        ProductoResponse response = new ProductoResponse();
        response.setProducto(producto);
        
        // Intentar obtener la categoría si existe categoriaId
        if (producto.getCategoriaId() != null) {
            try {
                Categoria categoria = categoriaClient.obtenerCategoria(producto.getCategoriaId());
                if (categoria != null) {
                    response.setCategoria(categoria);
                } else {
                    response.setCategoria(null);
                }
            } catch (Exception e) {
                // Si falla la comunicación con categoria-service, retornar solo el producto
                // Esto puede ocurrir si categoria-service no está disponible o la categoría no existe
                response.setCategoria(null);
            }
        } else {
            response.setCategoria(null);
        }
        
        return response;
    }
    
    public Producto crear(Producto producto) {
        return productoRepository.save(producto);
    }
    
    public Producto actualizar(Long id, Producto datosProducto) {
        Producto productoExistente = productoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
        
        productoExistente.setNombre(datosProducto.getNombre());
        productoExistente.setPrecio(datosProducto.getPrecio());
        productoExistente.setCategoriaId(datosProducto.getCategoriaId());
        
        return productoRepository.save(productoExistente);
    }
    
    public void eliminar(Long id) {
        if (!productoRepository.existsById(id)) {
            throw new RuntimeException("Producto no encontrado");
        }
        productoRepository.deleteById(id);
    }
}
